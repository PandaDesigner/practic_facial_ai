/**
 * Tipos principales de la aplicación
 * Main application types
 */

export interface Point2D {
  x: number;
  y: number;
}

export interface BoundingBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface FaceMetrics {
  confidence: number;
  boundingBox: BoundingBox;
  landmarks?: Point2D[];
  age?: number;
  gender?: "male" | "female";
  expressions?: Record<string, number>;
}

export interface ProcessingOptions {
  maxFaces?: number;
  minConfidence?: number;
  enableLandmarks?: boolean;
  enableAgeGender?: boolean;
  enableExpressions?: boolean;
}

export interface ModelConfig {
  modelPath: string;
  inputSize: number;
  scoreThreshold: number;
}

export interface AppConfig {
  models: {
    faceDetection: ModelConfig;
    faceLandmarks: ModelConfig;
    faceRecognition: ModelConfig;
    ageGender: ModelConfig;
    expressions: ModelConfig;
  };
  processing: ProcessingOptions;
  logging: {
    level: "debug" | "info" | "warn" | "error";
    enableConsole: boolean;
    enableFile: boolean;
  };
}

export type ErrorCode =
  | "MODEL_LOAD_ERROR"
  | "INITIALIZATION_ERROR"
  | "PROCESSING_ERROR"
  | "INVALID_INPUT"
  | "MEMORY_ERROR";

export interface AppError extends Error {
  code: ErrorCode;
  context?: Record<string, unknown>;
}
