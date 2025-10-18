# 🛠️ Development Rules - Facial AI Project

## 🔒 Type Safety Rules (MANDATORY)

### TypeScript Configuration
- [ ] **ALWAYS keep `"strict": true`** in `tsconfig.json`
- [ ] **Enable all strict mode flags** individually if needed:
  - `"noImplicitAny": true`
  - `"strictNullChecks": true`
  - `"strictFunctionTypes": true`
  - `"strictBindCallApply": true`
  - `"strictPropertyInitialization": true`
  - `"noImplicitReturns": true`
  - `"noImplicitThis": true`

### Interface and Type Definitions
- [ ] **Define interfaces** for all data structures (images, predictions, models)
- [ ] **Use TypeScript generics** for reusable ML components
- [ ] **Create type definitions** for:
  - Image data structures
  - Model prediction outputs
  - Training data formats
  - API request/response objects
  - Configuration objects

### Input Validation
- [ ] **Validate input data types** before processing
- [ ] **Use type guards** for runtime type checking
- [ ] **Implement schema validation** for external data
- [ ] **Handle type conversion** explicitly

## 📝 Code Style Rules (MANDATORY)

### Semicolon Rules
- [ ] **MANDATORY**: Every line of code must end with a semicolon (`;`)
- [ ] **MANDATORY**: After the semicolon there must be a line break
- [ ] **NOT ALLOWED**: Multiple statements on the same line

✅ **Correct:**
```typescript
const modelPath = "./models/face-detection.json";
const threshold = 0.8;
let isModelLoaded = false;
```

❌ **Incorrect:**
```typescript
const modelPath = "./models/face-detection.json"
const threshold = 0.8
let isModelLoaded = false; const confidence = 0.9;
```

### Spacing Rules
- [ ] **MANDATORY**: One space after each comma (`,`)
- [ ] **MANDATORY**: One space before and after operators (`=`, `+`, `-`, `*`, `/`, etc.)
- [ ] **MANDATORY**: One space after keywords (`if`, `for`, `while`, `function`, etc.)

✅ **Correct:**
```typescript
const prediction = confidence + bias;
if (isModelReady) {
  processImage();
}
const coordinates = [x, y, width, height];
```

### Braces and Blocks
- [ ] **MANDATORY**: Each opening brace (`{`) must be followed by a line break
- [ ] **MANDATORY**: Each closing brace (`}`) must be on its own line
- [ ] **MANDATORY**: Content inside braces must be indented

✅ **Correct:**
```typescript
if (modelLoaded) {
  const result = await model.predict(imageData);
  return result;
}

function detectFaces(image: ImageData) {
  const preprocessed = preprocessImage(image);
  return model.detect(preprocessed);
}
```

### Variable Declarations
- [ ] **MANDATORY**: One declaration per line
- [ ] **MANDATORY**: Each declaration must end with `;` and a line break
- [ ] **Use descriptive names** for variables and functions
- [ ] **Event functions** should be named with a "handle" prefix

✅ **Correct:**
```typescript
const modelUrl = "https://example.com/model.json";
const inputShape = [224, 224, 3];
const batchSize = 32;

const handleImageUpload = (event: Event) => {
  // Handle image upload logic
};

const handleModelLoad = async () => {
  // Handle model loading logic
};
```

### Function and Method Rules
- [ ] **MANDATORY**: Each method call must end with `;` and a line break
- [ ] **MANDATORY**: Parameters separated by comma and space
- [ ] **Use `const` instead of `function`** for function declarations
- [ ] **Define return types** explicitly

✅ **Correct:**
```typescript
const preprocessImage = (image: ImageData): tf.Tensor => {
  const tensor = tf.browser.fromPixels(image);
  const resized = tf.image.resizeBilinear(tensor, [224, 224]);
  return resized.div(255.0);
};

const result = await model.predict(inputTensor);
console.log("Prediction completed");
tensor.dispose();
```

### Import and Export Rules
- [ ] **MANDATORY**: Every import/export must end with `;` and a line break
- [ ] **Group imports** logically (external libraries, internal modules)
- [ ] **Use absolute paths** for internal imports when possible

✅ **Correct:**
```typescript
import * as tf from '@tensorflow/tfjs';
import { loadLayersModel } from '@tensorflow/tfjs-layers';
import { ImageData, PredictionResult } from '../types/ml-types';
import { preprocessImage } from '../utils/image-processing';

export default FaceDetectionModel;
export { ModelConfig, TrainingOptions };
```

## 🧠 ML-Specific Development Rules

### Model Handling
- [ ] **Always dispose tensors** after use to prevent memory leaks
- [ ] **Use try-catch blocks** around tensor operations
- [ ] **Validate tensor shapes** before operations
- [ ] **Implement proper error handling** for model loading

```typescript
const processImage = async (imageData: ImageData): Promise<PredictionResult> => {
  let inputTensor: tf.Tensor | null = null;
  
  try {
    inputTensor = preprocessImage(imageData);
    
    if (inputTensor.shape[0] !== 224 || inputTensor.shape[1] !== 224) {
      throw new Error("Invalid input tensor shape");
    }
    
    const prediction = await model.predict(inputTensor) as tf.Tensor;
    const result = await prediction.data();
    
    prediction.dispose();
    return parseResult(result);
    
  } catch (error) {
    console.error("Error processing image:", error);
    throw error;
  } finally {
    if (inputTensor) {
      inputTensor.dispose();
    }
  }
};
```

### Performance Rules
- [ ] **Profile memory usage** regularly
- [ ] **Batch process** multiple images when possible
- [ ] **Use Web Workers** for heavy computations
- [ ] **Implement caching** for frequently used models

### Error Handling
- [ ] **Implement graceful degradation** for model failures
- [ ] **Log performance metrics** (inference time, memory usage)
- [ ] **Provide meaningful error messages** in Spanish for user-facing errors
- [ ] **Handle network failures** for model loading

## 🔧 Development Tools Configuration

### ESLint Rules
```json
{
  "rules": {
    "semi": ["error", "always"],
    "@typescript-eslint/semi": ["error", "always"],
    "semi-spacing": ["error", { "before": false, "after": true }],
    "no-extra-semi": "error",
    "no-multiple-empty-lines": ["error", { "max": 1 }],
    "eol-last": ["error", "always"],
    "@typescript-eslint/explicit-function-return-type": "error",
    "@typescript-eslint/no-explicit-any": "error",
    "@typescript-eslint/no-unused-vars": "error"
  }
}
```

### Prettier Configuration
```json
{
  "semi": true,
  "singleQuote": false,
  "trailingComma": "es5",
  "tabWidth": 2,
  "useTabs": false,
  "printWidth": 100,
  "endOfLine": "lf"
}
```

## 📋 Code Review Checklist

### Before Committing
- [ ] All TypeScript compilation errors resolved
- [ ] All ESLint warnings addressed
- [ ] All tensors properly disposed
- [ ] Error handling implemented
- [ ] Performance considerations addressed
- [ ] Memory leaks checked
- [ ] Tests written and passing
- [ ] Documentation updated

### Code Quality Gates
- [ ] **Type Safety**: No `any` types used
- [ ] **Memory Management**: All tensors disposed
- [ ] **Error Handling**: Try-catch blocks around ML operations
- [ ] **Performance**: No blocking operations on main thread
- [ ] **Testing**: Unit tests for all ML functions
- [ ] **Documentation**: JSDoc comments for public functions

## 🚨 Critical Rules Summary

1. **FUNDAMENTAL RULE**: Every executable line of code must end with a semicolon (`;`) immediately followed by a line break
2. **TYPE SAFETY**: Always use strict TypeScript mode
3. **MEMORY MANAGEMENT**: Always dispose TensorFlow.js tensors
4. **ERROR HANDLING**: Implement proper error handling for all ML operations
5. **PERFORMANCE**: Profile and optimize memory usage regularly
6. **TESTING**: Write tests for all critical ML functions

---

**Adherence to these rules is mandatory for all contributors to the Facial AI project.**