# 📁 Project Structure Rules - Facial AI Project

## 🏗️ Directory Structure Standards (MANDATORY)

### Root Level Organization
```
practic_facial_ai/
├── src/                    # TypeScript source code (MANDATORY)
├── data/                   # Datasets and training data (MANDATORY)
├── dist/                   # Compiled JavaScript output (AUTO-GENERATED)
├── tests/                  # Unit and integration tests (MANDATORY)
├── docs/                   # Project documentation (MANDATORY)
├── models/                 # Saved ML models and weights (MANDATORY)
├── config/                 # Configuration files (MANDATORY)
├── scripts/                # Build and utility scripts (MANDATORY)
├── facial-rules/           # Project rules and guidelines (MANDATORY)
├── node_modules/           # Dependencies (AUTO-GENERATED)
├── package.json            # Project dependencies (MANDATORY)
├── tsconfig.json           # TypeScript configuration (MANDATORY)
├── .gitignore              # Git ignore rules (MANDATORY)
├── .env.example            # Environment variables template (MANDATORY)
└── README.md               # Project documentation (MANDATORY)
```

### Source Code Structure (`src/`)
```
src/
├── index.ts                # Main entry point (MANDATORY)
├── types/                  # TypeScript type definitions
│   ├── ml-types.ts         # Machine learning types
│   ├── api-types.ts        # API request/response types
│   ├── config-types.ts     # Configuration types
│   └── index.ts            # Type exports
├── models/                 # ML model definitions and management
│   ├── face-detection/     # Face detection model
│   ├── face-recognition/   # Face recognition model
│   ├── model-manager.ts    # Model loading and management
│   └── index.ts            # Model exports
├── data/                   # Data processing utilities
│   ├── preprocessing/      # Image preprocessing
│   ├── augmentation/       # Data augmentation
│   ├── validation/         # Data validation
│   └── index.ts            # Data utilities exports
├── utils/                  # Helper functions and utilities
│   ├── image-utils.ts      # Image processing utilities
│   ├── tensor-utils.ts     # TensorFlow.js utilities
│   ├── validation-utils.ts # Input validation utilities
│   ├── logger.ts           # Logging utilities
│   └── index.ts            # Utility exports
├── api/                    # API endpoints and routes
│   ├── routes/             # Route definitions
│   ├── middleware/         # Express middleware
│   ├── controllers/        # Request controllers
│   └── index.ts            # API exports
├── services/               # Business logic services
│   ├── face-detection.ts   # Face detection service
│   ├── face-recognition.ts # Face recognition service
│   ├── image-processing.ts # Image processing service
│   └── index.ts            # Service exports
└── constants/              # Application constants
    ├── model-constants.ts  # Model-related constants
    ├── api-constants.ts    # API-related constants
    └── index.ts            # Constants exports
```

## 📋 File Naming Conventions (MANDATORY)

### TypeScript Files
- [ ] **Use kebab-case** for file names: `face-detection.ts`
- [ ] **Use descriptive names** that indicate purpose
- [ ] **Include type suffix** for type files: `ml-types.ts`
- [ ] **Include service suffix** for services: `face-detection.service.ts`
- [ ] **Include utils suffix** for utilities: `image-utils.ts`

### Directory Naming
- [ ] **Use kebab-case** for directory names: `face-detection/`
- [ ] **Use plural forms** for collections: `models/`, `types/`, `utils/`
- [ ] **Use singular forms** for specific modules: `config/`, `data/`
- [ ] **Be descriptive** and avoid abbreviations

### Configuration Files
- [ ] **Use standard names**: `tsconfig.json`, `package.json`
- [ ] **Use environment-specific suffixes**: `config.dev.json`, `config.prod.json`
- [ ] **Use dot-prefix** for hidden files: `.gitignore`, `.env`

## 🗂️ Module Organization Rules

### Index Files (MANDATORY)
Every directory must have an `index.ts` file that exports public interfaces:

```typescript
// src/types/index.ts
export * from './ml-types';
export * from './api-types';
export * from './config-types';

// src/models/index.ts
export { FaceDetectionModel } from './face-detection/face-detection.model';
export { FaceRecognitionModel } from './face-recognition/face-recognition.model';
export { ModelManager } from './model-manager';

// src/utils/index.ts
export * from './image-utils';
export * from './tensor-utils';
export * from './validation-utils';
export { logger } from './logger';
```

### Import Organization
- [ ] **Group imports** by type (external, internal, relative)
- [ ] **Use absolute imports** for internal modules
- [ ] **Sort imports** alphabetically within groups
- [ ] **Use barrel exports** from index files

```typescript
// External libraries
import * as tf from '@tensorflow/tfjs';
import express from 'express';
import { Request, Response } from 'express';

// Internal modules (absolute imports)
import { FaceDetectionModel } from '@/models';
import { ImageProcessor } from '@/services';
import { MLTypes, APITypes } from '@/types';

// Relative imports (only for same directory)
import { validateImage } from './validation-utils';
import { preprocessImage } from './preprocessing-utils';
```

## 📊 Data Directory Structure

### Data Organization (`data/`)
```
data/
├── raw/                    # Original, unprocessed datasets
│   ├── training/           # Training images
│   ├── validation/         # Validation images
│   ├── testing/            # Test images
│   └── metadata/           # Dataset metadata and annotations
├── processed/              # Preprocessed and augmented data
│   ├── training/           # Processed training data
│   ├── validation/         # Processed validation data
│   ├── testing/            # Processed test data
│   └── cache/              # Cached preprocessed data
├── synthetic/              # Synthetically generated data
│   ├── augmented/          # Data augmentation results
│   ├── generated/          # AI-generated synthetic data
│   └── privacy/            # Privacy-preserving synthetic data
└── exports/                # Data exports and backups
    ├── embeddings/         # Facial embeddings
    ├── features/           # Extracted features
    └── annotations/        # Manual annotations and labels
```

### Data File Naming
- [ ] **Use timestamps** for versioned data: `dataset_2024-01-15.json`
- [ ] **Include data type** in name: `training_images_v1.tar.gz`
- [ ] **Use consistent prefixes**: `raw_`, `processed_`, `synthetic_`
- [ ] **Include metadata** in filename: `faces_1000samples_224x224.h5`

## 🤖 Models Directory Structure

### Model Organization (`models/`)
```
models/
├── face-detection/         # Face detection models
│   ├── weights/            # Model weights and checkpoints
│   ├── architecture/       # Model architecture definitions
│   ├── configs/            # Model configuration files
│   └── metadata/           # Model metadata and performance metrics
├── face-recognition/       # Face recognition models
│   ├── weights/
│   ├── architecture/
│   ├── configs/
│   └── metadata/
├── preprocessing/          # Preprocessing models (normalization, etc.)
├── production/             # Production-ready models
│   ├── current/            # Currently deployed models
│   ├── staging/            # Staging models for testing
│   └── archive/            # Archived model versions
└── experiments/            # Experimental models and research
    ├── baseline/           # Baseline models for comparison
    ├── ablation/           # Ablation study models
    └── research/           # Research and experimental models
```

### Model Versioning
- [ ] **Use semantic versioning**: `face-detection-v1.2.3`
- [ ] **Include training date**: `model_2024-01-15_v1.0.0`
- [ ] **Document model changes** in metadata files
- [ ] **Maintain model registry** with performance metrics

## 🧪 Testing Structure

### Test Organization (`tests/`)
```
tests/
├── unit/                   # Unit tests
│   ├── models/             # Model unit tests
│   ├── utils/              # Utility function tests
│   ├── services/           # Service layer tests
│   └── data/               # Data processing tests
├── integration/            # Integration tests
│   ├── api/                # API endpoint tests
│   ├── pipelines/          # ML pipeline tests
│   └── e2e/                # End-to-end tests
├── performance/            # Performance and load tests
│   ├── benchmarks/         # Performance benchmarks
│   ├── memory/             # Memory usage tests
│   └── latency/            # Latency tests
├── fixtures/               # Test data and fixtures
│   ├── images/             # Test images
│   ├── models/             # Mock models for testing
│   └── data/               # Test datasets
└── helpers/                # Test helper functions
    ├── mock-data.ts        # Mock data generators
    ├── test-utils.ts       # Testing utilities
    └── setup.ts            # Test environment setup
```

### Test File Naming
- [ ] **Use `.test.ts` suffix**: `face-detection.test.ts`
- [ ] **Mirror source structure**: `src/models/face-detection.ts` → `tests/unit/models/face-detection.test.ts`
- [ ] **Use descriptive names**: `integration-face-recognition-api.test.ts`

## 📚 Documentation Structure

### Documentation Organization (`docs/`)
```
docs/
├── api/                    # API documentation
│   ├── endpoints/          # Endpoint documentation
│   ├── schemas/            # API schema definitions
│   └── examples/           # Usage examples
├── models/                 # Model documentation
│   ├── architecture/       # Model architecture docs
│   ├── training/           # Training procedures
│   └── performance/        # Performance metrics
├── development/            # Development guides
│   ├── setup/              # Setup instructions
│   ├── contributing/       # Contribution guidelines
│   └── deployment/         # Deployment guides
├── user/                   # User documentation
│   ├── getting-started/    # Getting started guide
│   ├── tutorials/          # Step-by-step tutorials
│   └── faq/                # Frequently asked questions
└── assets/                 # Documentation assets
    ├── images/             # Documentation images
    ├── diagrams/           # Architecture diagrams
    └── videos/             # Tutorial videos
```

## ⚙️ Configuration Structure

### Configuration Organization (`config/`)
```
config/
├── environments/           # Environment-specific configs
│   ├── development.json    # Development configuration
│   ├── staging.json        # Staging configuration
│   ├── production.json     # Production configuration
│   └── testing.json        # Testing configuration
├── models/                 # Model configurations
│   ├── face-detection.json # Face detection model config
│   ├── face-recognition.json # Face recognition model config
│   └── preprocessing.json  # Preprocessing configuration
├── database/               # Database configurations
├── security/               # Security configurations
│   ├── cors.json           # CORS configuration
│   ├── rate-limiting.json  # Rate limiting configuration
│   └── encryption.json     # Encryption configuration
└── logging/                # Logging configurations
    ├── development.json    # Development logging
    ├── production.json     # Production logging
    └── error-tracking.json # Error tracking configuration
```

## 🔧 Scripts Structure

### Scripts Organization (`scripts/`)
```
scripts/
├── build/                  # Build scripts
│   ├── build-dev.sh        # Development build
│   ├── build-prod.sh       # Production build
│   └── clean.sh            # Clean build artifacts
├── data/                   # Data processing scripts
│   ├── download-datasets.sh # Dataset download
│   ├── preprocess-data.py  # Data preprocessing
│   └── validate-data.py    # Data validation
├── models/                 # Model management scripts
│   ├── train-model.py      # Model training
│   ├── evaluate-model.py   # Model evaluation
│   └── deploy-model.sh     # Model deployment
├── testing/                # Testing scripts
│   ├── run-tests.sh        # Run all tests
│   ├── coverage.sh         # Generate coverage report
│   └── benchmark.sh        # Performance benchmarks
└── deployment/             # Deployment scripts
    ├── deploy-dev.sh       # Development deployment
    ├── deploy-staging.sh   # Staging deployment
    └── deploy-prod.sh      # Production deployment
```

## 📋 File Organization Checklist

### Directory Structure
- [ ] All mandatory directories created
- [ ] Index files present in each module directory
- [ ] Consistent naming conventions applied
- [ ] Proper separation of concerns maintained

### File Organization
- [ ] Source files properly categorized
- [ ] Test files mirror source structure
- [ ] Configuration files environment-specific
- [ ] Documentation comprehensive and organized

### Import/Export Structure
- [ ] Barrel exports implemented
- [ ] Absolute imports configured
- [ ] Import groups properly organized
- [ ] Circular dependencies avoided

### Version Control
- [ ] .gitignore properly configured
- [ ] Large files excluded from repository
- [ ] Sensitive data not committed
- [ ] Binary files properly handled

## 🚨 Structure Violations (PROHIBITED)

### Forbidden Patterns
- [ ] **NEVER** put source code in root directory
- [ ] **NEVER** mix compiled and source files
- [ ] **NEVER** commit `node_modules/` or `dist/`
- [ ] **NEVER** use spaces in file/directory names
- [ ] **NEVER** create deeply nested directories (max 4 levels)

### Anti-Patterns to Avoid
- [ ] Circular imports between modules
- [ ] Mixing different concerns in same file
- [ ] Inconsistent naming conventions
- [ ] Missing index files for public APIs
- [ ] Hardcoded paths in imports

---

**Adherence to this project structure is mandatory for maintainability, scalability, and team collaboration in the Facial AI project.**