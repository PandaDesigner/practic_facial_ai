/**
 * Main entry point for the Facial Recognition Application
 * Initializes the application and sets up the user interface
 */

import { Logger, LogLevel } from "./utils/logger";
import {
  FacialRecognitionService,
  type FaceDetectionResult,
} from "./services/facial-recognition.service";
import type { ProcessingOptions } from "./types";
// Initialize logger
const logger = new Logger("FacialApp", LogLevel._INFO);

/**
 * Application configuration with Gherkin requirements
 */
const APP_CONFIG = {
  modelPath: "/models",
  maxLatencyMs: 50, // Requirement: latency < 50ms
  minImageWidth: 320, // Minimum resolution
  minImageHeight: 240,
  confidenceThreshold: 0.7, // Minimum confidence threshold
  videoConstraints: {
    width: { ideal: 640 },
    height: { ideal: 480 },
    facingMode: "user",
  },
  processingOptions: {
    maxFaces: 10,
    minConfidence: 0.5,
    enableLandmarks: true,
    enableAgeGender: false,
    enableExpressions: true,
    scoreThreshold: 0.5,
    inputSize: 416,
    maxResults: 10,
  } as ProcessingOptions,
  recognitionConfig: {
    modelPath: "/models",
    minConfidence: 0.5,
    maxResults: 10,
    enableLandmarks: true,
    enableExpressions: true,
  },
};

/**
 * Main application class
 */
class FacialRecognitionApp {
  private facialService: FacialRecognitionService;
  private videoElement: HTMLVideoElement | null = null;
  private canvasElement: HTMLCanvasElement | null = null;
  private stream: MediaStream | null = null;
  private isProcessing = false;

  constructor() {
    this.facialService = new FacialRecognitionService(APP_CONFIG);
    logger.info("Aplicación de reconocimiento facial inicializada");
  }

  /**
   * Initialize the application
   */
  public async init(): Promise<void> {
    try {
      logger.info("Iniciando aplicación...");

      // Initialize DOM elements
      this.initializeDOMElements();

      // Initialize facial recognition service
      await this.facialService.initialize();

      // Set up event listeners
      this.setupEventListeners();

      logger.info("Aplicación iniciada correctamente");
    } catch (error) {
      logger.error("Error al inicializar la aplicación", error);
      this.showError("Error al inicializar la aplicación. Por favor, recarga la página.");
    }
  }

  /**
   * Initialize DOM elements
   */
  private initializeDOMElements(): void {
    const doc = typeof globalThis.document !== "undefined" ? globalThis.document : undefined;
    this.videoElement = doc ? (doc.getElementById("video") as HTMLVideoElement) : null;
    this.canvasElement = doc ? (doc.getElementById("canvas") as HTMLCanvasElement) : null;

    if (!this.videoElement || !this.canvasElement) {
      throw new Error("Elementos de video o canvas no encontrados en el DOM");
    }

    if (this.canvasElement) {
      this.canvasElement.width = APP_CONFIG.videoConstraints.width.ideal;
      this.canvasElement.height = APP_CONFIG.videoConstraints.height.ideal;
    }
  }

  /**
   * Set up event listeners
   */
  private setupEventListeners(): void {
    const doc = typeof globalThis.document !== "undefined" ? globalThis.document : undefined;
    const startButton = doc ? doc.getElementById("startCamera") : null;
    const stopButton = doc ? doc.getElementById("stopCamera") : null;

    if (startButton) {
      startButton.addEventListener("click", () => this.startCamera());
    }

    if (stopButton) {
      stopButton.addEventListener("click", () => this.stopCamera());
    }

    if (typeof globalThis.window !== "undefined") {
      globalThis.window.addEventListener("resize", () => this.handleResize());
    }
  }

  /**
   * Start camera and begin face detection
   */
  public async startCamera(): Promise<void> {
    try {
      logger.info("Iniciando cámara...");
      this.updateStatus("Iniciando cámara...");

      const nav = typeof globalThis.navigator !== "undefined" ? globalThis.navigator : undefined;
      if (!nav?.mediaDevices?.getUserMedia) {
        throw new Error("API de cámara no disponible");
      }

      this.stream = await nav.mediaDevices.getUserMedia({
        video: APP_CONFIG.videoConstraints,
        audio: false,
      });

      if (this.videoElement) {
        this.videoElement.srcObject = this.stream;
        await this.videoElement.play();

        this.startFaceDetection();

        this.updateStatus("Cámara iniciada. Detectando rostros...");
        this.toggleButtons(true);
      }
    } catch (error) {
      logger.error("Error al iniciar la cámara", error);
      this.showError("Error al acceder a la cámara. Verifica los permisos.");
    }
  }

  /**
   * Stop camera and face detection
   */
  public stopCamera(): void {
    try {
      logger.info("Deteniendo cámara...");

      this.isProcessing = false;

      if (this.stream) {
        this.stream.getTracks().forEach((track) => track.stop());
        this.stream = null;
      }

      if (this.videoElement) {
        this.videoElement.srcObject = null;
      }

      if (this.canvasElement) {
        const ctx = this.canvasElement.getContext("2d");
        if (ctx) {
          ctx.clearRect(0, 0, this.canvasElement.width, this.canvasElement.height);
        }
      }

      this.updateStatus("Cámara detenida");
      this.toggleButtons(false);
    } catch (error) {
      logger.error("Error al detener la cámara", error);
    }
  }

  /**
   * Start face detection loop
   */
  private startFaceDetection(): void {
    this.isProcessing = true;
    this.detectFaces();
  }

  /**
   * Detect faces in the current video frame
   */
  private async detectFaces(): Promise<void> {
    if (!this.isProcessing || !this.videoElement || !this.canvasElement) {
      return;
    }

    try {
      const detections = await this.facialService.detectFaces(this.videoElement);
      this.drawDetections(detections);
      this.updateFaceCount(detections.length);
    } catch (error) {
      logger.error("Error en la detección de rostros", error);
    }

    if (this.isProcessing) {
      const raf =
        typeof globalThis.requestAnimationFrame !== "undefined"
          ? globalThis.requestAnimationFrame
          : undefined;
      if (raf) {
        raf(() => this.detectFaces());
      } else {
        globalThis.setTimeout(() => this.detectFaces(), 16);
      }
    }
  }

  /**
   * Draw face detections on canvas
   */
  private drawDetections(detections: FaceDetectionResult[]): void {
    if (!this.canvasElement || !this.videoElement) return;

    const ctx = this.canvasElement.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, this.canvasElement.width, this.canvasElement.height);
    ctx.drawImage(this.videoElement, 0, 0, this.canvasElement.width, this.canvasElement.height);

    ctx.strokeStyle = "#00ff00";
    ctx.lineWidth = 2;
    ctx.font = "16px Arial";
    ctx.fillStyle = "#00ff00";

    detections.forEach((detection, index) => {
      const det = detection.detection as unknown as {
        box?: { x: number; y: number; width: number; height: number };
        score?: number;
      };
      if (det.box) {
        const { x, y, width, height } = det.box;
        ctx.strokeRect(x, y, width, height);
        const confidence = Math.round((det.score ?? 0) * 100);
        ctx.fillText(`Rostro ${index + 1}: ${confidence}%`, x, y - 5);
      }
    });
  }

  /**
   * Update face count display
   */
  private updateFaceCount(count: number): void {
    const doc = typeof globalThis.document !== "undefined" ? globalThis.document : undefined;
    const faceCountElement = doc ? doc.getElementById("faceCount") : null;
    if (faceCountElement) {
      faceCountElement.textContent = count.toString();
    }
  }

  /**
   * Update status message
   */
  private updateStatus(message: string): void {
    const doc = typeof globalThis.document !== "undefined" ? globalThis.document : undefined;
    const statusElement = doc ? doc.getElementById("status") : null;
    if (statusElement) {
      statusElement.textContent = message;
      statusElement.className = "status-info";
    }
  }

  /**
   * Show error message
   */
  private showError(message: string): void {
    const doc = typeof globalThis.document !== "undefined" ? globalThis.document : undefined;
    const statusElement = doc ? doc.getElementById("status") : null;
    if (statusElement) {
      statusElement.textContent = message;
      statusElement.className = "status-error";
    }
  }

  /**
   * Toggle button states
   */
  private toggleButtons(cameraActive: boolean): void {
    const doc = typeof globalThis.document !== "undefined" ? globalThis.document : undefined;
    const startButton = doc ? (doc.getElementById("startCamera") as HTMLButtonElement) : null;
    const stopButton = doc ? (doc.getElementById("stopCamera") as HTMLButtonElement) : null;

    if (startButton) {
      startButton.disabled = cameraActive;
    }

    if (stopButton) {
      stopButton.disabled = !cameraActive;
    }
  }

  /**
   * Handle window resize
   */
  private handleResize(): void {
    if (this.canvasElement && this.videoElement) {
      const rect = this.videoElement.getBoundingClientRect();
      this.canvasElement.style.width = `${rect.width}px`;
      this.canvasElement.style.height = `${rect.height}px`;
    }
  }

  /**
   * Cleanup resources
   */
  public cleanup(): void {
    this.stopCamera();
    this.facialService.dispose();
    logger.info("Recursos de la aplicación liberados");
  }
}

/**
 * Initialize application when DOM is loaded
 */
if (typeof globalThis.document !== "undefined") {
  globalThis.document.addEventListener("DOMContentLoaded", async () => {
    const app = new FacialRecognitionApp();

    try {
      await app.init();
    } catch (error) {
      logger.error("Error fatal al inicializar la aplicación", error);
    }

    if (typeof globalThis.window !== "undefined") {
      globalThis.window.addEventListener("beforeunload", () => {
        app.cleanup();
      });
    }
  });
}

// Export for testing
export { FacialRecognitionApp, APP_CONFIG };
