/**
 * Servicio principal de reconocimiento facial
 * Main facial recognition service
 */

import * as tf from "@tensorflow/tfjs";
import * as faceapi from "face-api.js";
import { Logger } from "../utils/logger";

export interface FaceDetectionResult {
  detection: faceapi.FaceDetection;
  landmarks?: faceapi.FaceLandmarks68;
  descriptor?: Float32Array;
  expressions?: faceapi.FaceExpressions;
  confidence: number;
  processingTime: number;
  isKnown: boolean;
}

export interface RecognitionConfig {
  modelPath: string;
  minConfidence: number;
  maxResults: number;
  enableLandmarks: boolean;
  enableExpressions: boolean;
  maxLatencyMs: number;
  minImageWidth: number;
  minImageHeight: number;
  confidenceThreshold: number;
}

export interface PerformanceMetrics {
  totalProcessingTime: number;
  detectionTime: number;
  landmarksTime: number;
  descriptorTime: number;
  expressionsTime: number;
  averageConfidence: number;
  facesDetected: number;
}

export interface ImageQualityResult {
  isValid: boolean;
  width: number;
  height: number;
  reason?: string;
}

export class FacialRecognitionService {
  private logger: Logger;
  private isInitialized: boolean = false;
  private config: RecognitionConfig;
  private performanceMetrics: PerformanceMetrics;
  private knownFaces: Map<string, Float32Array> = new Map();

  constructor(config?: Partial<RecognitionConfig>) {
    this.logger = new Logger("FacialRecognitionService");
    this.config = {
      modelPath: "/models",
      minConfidence: 0.5,
      maxResults: 10,
      enableLandmarks: true,
      enableExpressions: true,
      maxLatencyMs: 50,
      minImageWidth: 160,
      minImageHeight: 160,
      confidenceThreshold: 0.6,
      ...config,
    };

    this.performanceMetrics = {
      totalProcessingTime: 0,
      detectionTime: 0,
      landmarksTime: 0,
      descriptorTime: 0,
      expressionsTime: 0,
      averageConfidence: 0,
      facesDetected: 0,
    };
  }

  /**
   * Inicializa el servicio de reconocimiento facial
   * Initializes the facial recognition service
   */
  public async initialize(): Promise<void> {
    try {
      this.logger.info("Inicializando servicio de reconocimiento facial...");

      // Configurar TensorFlow.js
      await tf.ready();
      this.logger.info("TensorFlow.js inicializado correctamente");

      // Cargar modelos de face-api.js
      await this.loadModels();

      this.isInitialized = true;
      this.logger.info("Servicio de reconocimiento facial inicializado correctamente");
    } catch (error) {
      this.logger.error("Error al inicializar el servicio:", error);
      throw error;
    }
  }

  /**
   * Carga los modelos necesarios para el reconocimiento facial
   * Loads the necessary models for facial recognition
   */
  private async loadModels(): Promise<void> {
    try {
      this.logger.info("Cargando modelos de reconocimiento facial...");

      // Cargar modelo de detección de rostros
      await faceapi.nets.tinyFaceDetector.loadFromUri(this.config.modelPath);
      this.logger.debug("Modelo TinyFaceDetector cargado");

      // Cargar modelo de landmarks si está habilitado
      if (this.config.enableLandmarks) {
        await faceapi.nets.faceLandmark68Net.loadFromUri(this.config.modelPath);
        this.logger.debug("Modelo FaceLandmark68Net cargado");
      }

      // Cargar modelo de reconocimiento facial
      await faceapi.nets.faceRecognitionNet.loadFromUri(this.config.modelPath);
      this.logger.debug("Modelo FaceRecognitionNet cargado");

      // Cargar modelo de expresiones si está habilitado
      if (this.config.enableExpressions) {
        await faceapi.nets.faceExpressionNet.loadFromUri(this.config.modelPath);
        this.logger.debug("Modelo FaceExpressionNet cargado");
      }

      this.logger.info("Todos los modelos cargados correctamente");
    } catch (error) {
      this.logger.error("Error al cargar los modelos:", error);
      throw new Error(`Error al cargar modelos: ${error}`);
    }
  }

  /**
   * Valida la calidad de la imagen de entrada
   * Validates the quality of the input image
   */
  private validateImageQuality(
    input: HTMLImageElement | HTMLCanvasElement | HTMLVideoElement
  ): ImageQualityResult {
    let width: number;
    let height: number;

    if (input instanceof HTMLImageElement) {
      width = input.naturalWidth || input.width;
      height = input.naturalHeight || input.height;
    } else if (input instanceof HTMLCanvasElement) {
      width = input.width;
      height = input.height;
    } else {
      width = input.videoWidth;
      height = input.videoHeight;
    }

    if (width < this.config.minImageWidth || height < this.config.minImageHeight) {
      return {
        isValid: false,
        width,
        height,
        reason: `Resolución insuficiente: ${width}x${height}. Mínimo requerido: ${this.config.minImageWidth}x${this.config.minImageHeight}`,
      };
    }

    return {
      isValid: true,
      width,
      height,
    };
  }

  /**
   * Compara un descriptor facial con rostros conocidos
   * Compares a facial descriptor with known faces
   */
  private identifyFace(descriptor: Float32Array): { isKnown: boolean; confidence: number } {
    if (this.knownFaces.size === 0) {
      return { isKnown: false, confidence: 0 };
    }

    let bestMatch = 0;
    for (const knownDescriptor of this.knownFaces.values()) {
      const distance = faceapi.euclideanDistance(descriptor, knownDescriptor);
      const similarity = 1 - distance;
      if (similarity > bestMatch) {
        bestMatch = similarity;
      }
    }

    return {
      isKnown: bestMatch >= this.config.confidenceThreshold,
      confidence: bestMatch,
    };
  }

  /**
   * Detecta rostros en una imagen con medición de rendimiento
   * Detects faces in an image with performance measurement
   */
  public async detectFaces(
    input: HTMLImageElement | HTMLCanvasElement | HTMLVideoElement
  ): Promise<FaceDetectionResult[]> {
    if (!this.isInitialized) {
      throw new Error("El servicio no ha sido inicializado. Llama a initialize() primero.");
    }

    const startTime = globalThis.performance.now();

    try {
      // Validar calidad de imagen
      const qualityCheck = this.validateImageQuality(input);
      if (!qualityCheck.isValid) {
        this.logger.warn(`Imagen rechazada: ${qualityCheck.reason}`);
        throw new Error(`Calidad de imagen insuficiente: ${qualityCheck.reason}`);
      }

      this.logger.debug("Iniciando detección de rostros...");

      const detectionStart = globalThis.performance.now();
      const detections = await faceapi
        .detectAllFaces(
          input,
          new faceapi.TinyFaceDetectorOptions({
            inputSize: 416,
            scoreThreshold: this.config.minConfidence,
          })
        )
        .withFaceLandmarks()
        .withFaceDescriptors()
        .withFaceExpressions();

      const detectionTime = globalThis.performance.now() - detectionStart;

      const results: FaceDetectionResult[] = detections.map((detection) => {
        const processingTime = globalThis.performance.now() - startTime;
        const identification = this.identifyFace(detection.descriptor);

        return {
          detection: detection.detection,
          landmarks: detection.landmarks,
          descriptor: detection.descriptor,
          expressions: detection.expressions,
          confidence: identification.confidence,
          processingTime,
          isKnown: identification.isKnown,
        };
      });

      const totalTime = globalThis.performance.now() - startTime;

      // Actualizar métricas de rendimiento
      this.performanceMetrics.totalProcessingTime = totalTime;
      this.performanceMetrics.detectionTime = detectionTime;
      this.performanceMetrics.facesDetected = results.length;
      this.performanceMetrics.averageConfidence =
        results.reduce((sum, r) => sum + r.confidence, 0) / results.length || 0;

      // Verificar latencia
      if (totalTime > this.config.maxLatencyMs) {
        this.logger.warn(
          `Latencia excedida: ${totalTime.toFixed(2)}ms > ${this.config.maxLatencyMs}ms`
        );
      }

      this.logger.debug(`Detectados ${results.length} rostros en ${totalTime.toFixed(2)}ms`);

      return results.slice(0, this.config.maxResults);
    } catch (error) {
      const totalTime = globalThis.performance.now() - startTime;
      this.logger.error(`Error en la detección de rostros (${totalTime.toFixed(2)}ms):`, error);
      throw error;
    }
  }

  /**
   * Registra un rostro conocido en el sistema
   * Registers a known face in the system
   */
  public registerKnownFace(id: string, descriptor: Float32Array): void {
    this.knownFaces.set(id, descriptor);
    this.logger.info(`Rostro registrado: ${id}`);
  }

  /**
   * Elimina un rostro conocido del sistema
   * Removes a known face from the system
   */
  public removeKnownFace(id: string): boolean {
    const removed = this.knownFaces.delete(id);
    if (removed) {
      this.logger.info(`Rostro eliminado: ${id}`);
    }

    return removed;
  }

  /**
   * Obtiene las métricas de rendimiento actuales
   * Gets current performance metrics
   */
  public getPerformanceMetrics(): PerformanceMetrics {
    return { ...this.performanceMetrics };
  }

  /**
   * Reinicia las métricas de rendimiento
   * Resets performance metrics
   */
  public resetPerformanceMetrics(): void {
    this.performanceMetrics = {
      totalProcessingTime: 0,
      detectionTime: 0,
      landmarksTime: 0,
      descriptorTime: 0,
      expressionsTime: 0,
      averageConfidence: 0,
      facesDetected: 0,
    };
  }

  /**
   * Implementa estrategia de recuperación para falsos negativos
   * Implements recovery strategy for false negatives
   */
  public async retryDetectionWithRecovery(
    input: HTMLImageElement | HTMLCanvasElement | HTMLVideoElement,
    maxRetries: number = 3
  ): Promise<FaceDetectionResult[]> {
    let lastError: Error | null = null;

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        this.logger.debug(`Intento de detección ${attempt}/${maxRetries}`);
        const results = await this.detectFaces(input);

        if (results.length > 0) {
          this.logger.info(`Recuperación exitosa en intento ${attempt}`);

          return results;
        }

        // Si no se detectaron rostros, esperar un poco antes del siguiente intento
        if (attempt < maxRetries) {
          await new Promise((resolve) => setTimeout(resolve, 100));
        }
      } catch (error) {
        lastError = error as Error;
        this.logger.warn(`Fallo en intento ${attempt}: ${error}`);

        if (attempt < maxRetries) {
          await new Promise((resolve) => setTimeout(resolve, 200));
        }
      }
    }

    this.logger.error(`Fallo de reconocimiento después de ${maxRetries} intentos`);
    throw lastError || new Error("Fallo de reconocimiento: No se pudieron detectar rostros");
  }

  /**
   * Libera los recursos utilizados por el servicio
   * Releases resources used by the service
   */
  public dispose(): void {
    try {
      this.logger.info("Liberando recursos del servicio...");

      // Limpiar memoria de TensorFlow.js
      tf.disposeVariables();

      // Limpiar rostros conocidos
      this.knownFaces.clear();

      // Reiniciar métricas
      this.resetPerformanceMetrics();

      this.isInitialized = false;
      this.logger.info("Recursos liberados correctamente");
    } catch (error) {
      this.logger.error("Error al liberar recursos:", error);
    }
  }

  /**
   * Verifica si el servicio está inicializado
   * Checks if the service is initialized
   */
  public get initialized(): boolean {
    return this.isInitialized;
  }

  /**
   * Obtiene la configuración actual del servicio
   * Gets current service configuration
   */
  public get configuration(): RecognitionConfig {
    return { ...this.config };
  }

  /**
   * Obtiene el número de rostros conocidos registrados
   * Gets the number of registered known faces
   */
  public get knownFacesCount(): number {
    return this.knownFaces.size;
  }
}
