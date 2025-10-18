# 🧠 Machine Learning Rules - Facial AI Project

## 🎯 Core ML Development Principles

### Model Architecture & Design
- [ ] **Separate concerns**: Model loading, data preprocessing, and inference must be in different modules
- [ ] **Implement modular design**: Each ML component should be independently testable
- [ ] **Use factory patterns** for model creation and configuration
- [ ] **Abstract model interfaces** to support multiple model types
- [ ] **Version control models** with semantic versioning

### Model Loading & Management
- [ ] **Implement lazy loading** for models to improve startup time
- [ ] **Cache loaded models** in memory when appropriate
- [ ] **Provide fallback models** for different performance requirements
- [ ] **Validate model integrity** before use (checksum verification)
- [ ] **Handle model loading failures** gracefully

```typescript
interface ModelManager {
  loadModel(modelPath: string, config: ModelConfig): Promise<tf.LayersModel>;
  validateModel(model: tf.LayersModel): boolean;
  disposeModel(modelId: string): void;
  getModelInfo(modelId: string): ModelInfo;
}

const loadFaceDetectionModel = async (): Promise<tf.LayersModel> => {
  try {
    const modelUrl = process.env.FACE_MODEL_URL || './models/face-detection.json';
    const model = await tf.loadLayersModel(modelUrl);
    
    if (!validateModelArchitecture(model)) {
      throw new Error('Arquitectura del modelo inválida');
    }
    
    console.log('✅ Modelo de detección facial cargado exitosamente');
    return model;
    
  } catch (error) {
    console.error('❌ Error al cargar el modelo:', error);
    throw new Error('No se pudo cargar el modelo de detección facial');
  }
};
```

## 📊 Data Management Rules

### Data Preprocessing
- [ ] **Standardize input formats** (ImageData, HTMLImageElement, Canvas)
- [ ] **Implement consistent normalization** (0-1 range for pixel values)
- [ ] **Validate input dimensions** before processing
- [ ] **Handle different image formats** (JPEG, PNG, WebP)
- [ ] **Implement data augmentation** for training robustness

```typescript
interface ImagePreprocessor {
  normalize(image: tf.Tensor): tf.Tensor;
  resize(image: tf.Tensor, targetSize: [number, number]): tf.Tensor;
  validate(image: tf.Tensor): boolean;
  augment(image: tf.Tensor, options: AugmentationOptions): tf.Tensor;
}

const preprocessImage = (imageData: ImageData): tf.Tensor => {
  let tensor: tf.Tensor | null = null;
  
  try {
    // Convert to tensor
    tensor = tf.browser.fromPixels(imageData);
    
    // Validate dimensions
    if (tensor.shape.length !== 3) {
      throw new Error('Formato de imagen inválido');
    }
    
    // Resize to model input size
    const resized = tf.image.resizeBilinear(tensor, [224, 224]);
    tensor.dispose();
    
    // Normalize pixel values to [0, 1]
    const normalized = resized.div(255.0);
    resized.dispose();
    
    // Add batch dimension
    const batched = normalized.expandDims(0);
    normalized.dispose();
    
    return batched;
    
  } catch (error) {
    if (tensor) tensor.dispose();
    throw new Error(`Error en preprocesamiento: ${error.message}`);
  }
};
```

### Data Validation
- [ ] **Validate data integrity** before training or inference
- [ ] **Check for data leakage** between train/validation/test sets
- [ ] **Implement data quality metrics**
- [ ] **Monitor data distribution shifts**
- [ ] **Document data sources** and preprocessing steps

### Dataset Management
- [ ] **Never commit large datasets** to Git (use .gitignore)
- [ ] **Use data versioning tools** (DVC, MLflow)
- [ ] **Split data properly** (70% train, 15% validation, 15% test)
- [ ] **Maintain data lineage** documentation
- [ ] **Implement data backup strategies**

## 🔄 Training & Inference Rules

### Training Pipeline
- [ ] **Implement reproducible training** with fixed random seeds
- [ ] **Use proper validation strategies** (k-fold, stratified sampling)
- [ ] **Monitor training metrics** (loss, accuracy, validation loss)
- [ ] **Implement early stopping** to prevent overfitting
- [ ] **Save model checkpoints** during training

```typescript
interface TrainingConfig {
  batchSize: number;
  epochs: number;
  learningRate: number;
  validationSplit: number;
  earlyStoppingPatience: number;
  checkpointPath: string;
}

const trainModel = async (
  model: tf.LayersModel,
  trainData: tf.data.Dataset<tf.TensorContainer>,
  validationData: tf.data.Dataset<tf.TensorContainer>,
  config: TrainingConfig
): Promise<tf.History> => {
  
  const callbacks = [
    tf.callbacks.earlyStopping({
      monitor: 'val_loss',
      patience: config.earlyStoppingPatience,
      verbose: 1
    }),
    tf.callbacks.modelCheckpoint({
      filepath: config.checkpointPath,
      monitor: 'val_accuracy',
      saveFreq: 'epoch',
      verbose: 1
    })
  ];
  
  try {
    const history = await model.fitDataset(trainData, {
      epochs: config.epochs,
      validationData: validationData,
      callbacks: callbacks,
      verbose: 1
    });
    
    console.log('✅ Entrenamiento completado exitosamente');
    return history;
    
  } catch (error) {
    console.error('❌ Error durante el entrenamiento:', error);
    throw error;
  }
};
```

### Inference Rules
- [ ] **Implement batch inference** for multiple images
- [ ] **Handle inference errors** gracefully
- [ ] **Log performance metrics** (inference time, memory usage)
- [ ] **Implement confidence thresholding**
- [ ] **Provide prediction explanations** when possible

```typescript
interface PredictionResult {
  confidence: number;
  boundingBox: BoundingBox;
  landmarks?: FacialLandmarks;
  processingTime: number;
  modelVersion: string;
}

const performInference = async (
  model: tf.LayersModel,
  inputTensor: tf.Tensor
): Promise<PredictionResult> => {
  const startTime = performance.now();
  let prediction: tf.Tensor | null = null;
  
  try {
    prediction = model.predict(inputTensor) as tf.Tensor;
    const predictionData = await prediction.data();
    const processingTime = performance.now() - startTime;
    
    const result: PredictionResult = {
      confidence: predictionData[0],
      boundingBox: extractBoundingBox(predictionData),
      processingTime: processingTime,
      modelVersion: model.getConfig().name || 'unknown'
    };
    
    // Log performance metrics
    console.log(`Inferencia completada en ${processingTime.toFixed(2)}ms`);
    
    return result;
    
  } catch (error) {
    console.error('Error en inferencia:', error);
    throw new Error('Fallo en la predicción del modelo');
  } finally {
    if (prediction) prediction.dispose();
  }
};
```

## 🚀 Performance Optimization Rules

### Memory Management
- [ ] **Always dispose tensors** after use
- [ ] **Monitor memory usage** during training and inference
- [ ] **Implement tensor pooling** for frequently used shapes
- [ ] **Use tf.tidy()** for automatic memory cleanup
- [ ] **Profile memory leaks** regularly

```typescript
const processImageBatch = async (images: ImageData[]): Promise<PredictionResult[]> => {
  return tf.tidy(() => {
    const tensorBatch = images.map(img => preprocessImage(img));
    const batchTensor = tf.stack(tensorBatch);
    
    // Dispose individual tensors
    tensorBatch.forEach(tensor => tensor.dispose());
    
    const predictions = model.predict(batchTensor) as tf.Tensor;
    const results = extractResults(predictions);
    
    // Tensors are automatically disposed by tf.tidy()
    return results;
  });
};
```

### Computational Efficiency
- [ ] **Use GPU acceleration** when available
- [ ] **Implement model quantization** for production
- [ ] **Optimize batch sizes** for hardware
- [ ] **Use Web Workers** for heavy computations
- [ ] **Implement progressive loading** for large models

### Caching Strategies
- [ ] **Cache preprocessed data** when appropriate
- [ ] **Implement model result caching** for identical inputs
- [ ] **Use browser storage** for model caching
- [ ] **Implement cache invalidation** strategies

## 📈 Monitoring & Evaluation Rules

### Performance Metrics
- [ ] **Track inference latency** (p50, p95, p99)
- [ ] **Monitor memory consumption** patterns
- [ ] **Measure model accuracy** on validation sets
- [ ] **Track prediction confidence** distributions
- [ ] **Monitor error rates** and failure modes

### Model Evaluation
- [ ] **Implement A/B testing** for model comparisons
- [ ] **Use confusion matrices** for classification tasks
- [ ] **Calculate precision, recall, F1-score**
- [ ] **Analyze model bias** across different demographics
- [ ] **Test edge cases** and adversarial examples

### Logging & Debugging
- [ ] **Log all model operations** with appropriate levels
- [ ] **Implement structured logging** for ML events
- [ ] **Track model versions** in production
- [ ] **Monitor data drift** over time
- [ ] **Implement alerting** for model performance degradation

```typescript
interface MLLogger {
  logInference(modelId: string, inputShape: number[], result: PredictionResult): void;
  logError(operation: string, error: Error, context: any): void;
  logPerformance(operation: string, duration: number, memoryUsage: number): void;
  logModelLoad(modelId: string, version: string, loadTime: number): void;
}

const logger: MLLogger = {
  logInference: (modelId, inputShape, result) => {
    console.log(`[ML_INFERENCE] Modelo: ${modelId}, Entrada: ${inputShape}, Confianza: ${result.confidence}, Tiempo: ${result.processingTime}ms`);
  },
  
  logError: (operation, error, context) => {
    console.error(`[ML_ERROR] Operación: ${operation}, Error: ${error.message}`, context);
  },
  
  logPerformance: (operation, duration, memoryUsage) => {
    console.log(`[ML_PERFORMANCE] ${operation}: ${duration}ms, Memoria: ${memoryUsage}MB`);
  },
  
  logModelLoad: (modelId, version, loadTime) => {
    console.log(`[ML_MODEL] Cargado: ${modelId} v${version} en ${loadTime}ms`);
  }
};
```

## 🔧 Model Deployment Rules

### Production Readiness
- [ ] **Implement health checks** for deployed models
- [ ] **Use model versioning** in production
- [ ] **Implement gradual rollouts** for new models
- [ ] **Monitor production performance** continuously
- [ ] **Implement rollback strategies** for failed deployments

### API Design
- [ ] **Design consistent API interfaces** for all models
- [ ] **Implement proper error responses** with Spanish messages
- [ ] **Use appropriate HTTP status codes**
- [ ] **Implement rate limiting** for inference endpoints
- [ ] **Document API specifications** thoroughly

### Testing Rules
- [ ] **Write unit tests** for all ML functions
- [ ] **Implement integration tests** for model pipelines
- [ ] **Test with edge cases** and invalid inputs
- [ ] **Validate model outputs** against expected ranges
- [ ] **Test performance** under load

## 📋 ML Development Checklist

### Before Model Training
- [ ] Data quality validated
- [ ] Preprocessing pipeline tested
- [ ] Training/validation split verified
- [ ] Hyperparameters documented
- [ ] Baseline metrics established

### Before Model Deployment
- [ ] Model accuracy meets requirements
- [ ] Performance benchmarks passed
- [ ] Memory usage optimized
- [ ] Error handling implemented
- [ ] Monitoring configured
- [ ] Documentation completed

### Production Monitoring
- [ ] Model performance tracked
- [ ] Data drift monitored
- [ ] Error rates within limits
- [ ] Latency requirements met
- [ ] Resource usage optimized

---

**These ML rules ensure robust, scalable, and maintainable machine learning systems for the Facial AI project.**