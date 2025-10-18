# 📋 Facial AI Project Rules

Este directorio contiene todas las reglas y estándares obligatorios para el desarrollo del proyecto **practic_facial_ai**. Estas reglas garantizan la calidad del código, la seguridad, la ética y la mantenibilidad del proyecto.

## 📚 Índice de Reglas

### 🛠️ [Development Rules](./development-rules.md)
**Reglas de desarrollo y estándares de código TypeScript**
- Configuración de TypeScript estricta
- Estándares de estilo de código (semicolons, espaciado, llaves)
- Reglas específicas para Machine Learning
- Configuración de herramientas (ESLint, Prettier)
- Checklist de revisión de código

### 🧠 [ML Rules](./ml-rules.md)
**Mejores prácticas para desarrollo de Machine Learning**
- Arquitectura y diseño de modelos
- Gestión de datos y preprocesamiento
- Pipelines de entrenamiento e inferencia
- Optimización de rendimiento y memoria
- Monitoreo y evaluación de modelos

### 🛡️ [Security & Ethics Rules](./security-ethics-rules.md)
**Seguridad, privacidad y consideraciones éticas**
- Protección de datos personales y biométricos
- Anonimización y gestión de consentimiento
- Seguridad de APIs y manejo de datos
- Prevención de sesgos y equidad
- Transparencia y derechos de usuarios

### 📁 [Project Structure Rules](./project-structure-rules.md)
**Organización de archivos y estructura del proyecto**
- Estructura de directorios obligatoria
- Convenciones de nomenclatura
- Organización de módulos e imports
- Estructura de datos, modelos y tests
- Patrones prohibidos y anti-patrones

### 🔄 [Workflow Rules](./workflow-rules.md)
**Procesos de desarrollo y flujo de trabajo Git**
- Estrategia de branching (GitFlow)
- Estándares de commits y pull requests
- Proceso de revisión de código
- CI/CD y testing workflow
- Gestión de proyectos y issues

## 🚨 Cumplimiento Obligatorio

### Reglas Críticas (MANDATORY)
Estas reglas son **obligatorias** y su incumplimiento puede resultar en:
- Rechazo automático de pull requests
- Fallo en CI/CD pipeline
- Bloqueo de deployment
- Revisión de seguridad adicional

#### Reglas Fundamentales:
1. **Punto y coma obligatorio**: Toda línea ejecutable debe terminar con `;`
2. **TypeScript estricto**: `"strict": true` siempre habilitado
3. **Disposición de tensores**: Todos los tensores de TensorFlow.js deben ser liberados
4. **Manejo de errores**: Implementar try-catch en todas las operaciones ML
5. **Anonimización de datos**: Nunca almacenar datos faciales sin anonimizar
6. **Revisión de código**: Ningún código puede ir a producción sin revisión

### Herramientas de Cumplimiento

#### Automatización
```json
{
  "scripts": {
    "lint": "eslint src/**/*.ts --fix",
    "type-check": "tsc --noEmit",
    "test": "jest --coverage",
    "security-audit": "npm audit && snyk test",
    "pre-commit": "npm run lint && npm run type-check && npm run test"
  }
}
```

#### Pre-commit Hooks
```bash
#!/bin/sh
# .git/hooks/pre-commit

echo "🔍 Ejecutando verificaciones pre-commit..."

# Verificar TypeScript
npm run type-check
if [ $? -ne 0 ]; then
  echo "❌ Errores de TypeScript encontrados"
  exit 1
fi

# Verificar linting
npm run lint
if [ $? -ne 0 ]; then
  echo "❌ Errores de linting encontrados"
  exit 1
fi

# Ejecutar tests
npm run test
if [ $? -ne 0 ]; then
  echo "❌ Tests fallaron"
  exit 1
fi

echo "✅ Todas las verificaciones pasaron"
```

## 📊 Métricas de Calidad

### Objetivos de Calidad
- **Cobertura de tests**: Mínimo 80%
- **Complejidad ciclomática**: Máximo 10 por función
- **Deuda técnica**: Máximo rating B en SonarQube
- **Vulnerabilidades de seguridad**: 0 críticas, máximo 5 menores
- **Performance**: Inferencia ML < 100ms en promedio

### Monitoreo Continuo
```typescript
// Ejemplo de métricas que se deben trackear
interface QualityMetrics {
  testCoverage: number;        // > 80%
  codeComplexity: number;      // < 10
  securityVulnerabilities: {
    critical: number;          // = 0
    high: number;             // < 3
    medium: number;           // < 10
  };
  performanceMetrics: {
    inferenceTime: number;     // < 100ms
    memoryUsage: number;       // < 512MB
    errorRate: number;         // < 1%
  };
}
```

## 🔧 Configuración del Entorno

### Configuración Requerida

#### ESLint (.eslintrc.json)
```json
{
  "extends": [
    "@typescript-eslint/recommended",
    "plugin:security/recommended"
  ],
  "rules": {
    "semi": ["error", "always"],
    "@typescript-eslint/explicit-function-return-type": "error",
    "@typescript-eslint/no-explicit-any": "error",
    "security/detect-object-injection": "error"
  }
}
```

#### Prettier (.prettierrc)
```json
{
  "semi": true,
  "singleQuote": false,
  "trailingComma": "es5",
  "tabWidth": 2,
  "printWidth": 100
}
```

#### TypeScript (tsconfig.json)
```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "noImplicitReturns": true,
    "noImplicitThis": true
  }
}
```

## 📋 Checklists de Verificación

### Checklist de Desarrollo
- [ ] Reglas de desarrollo aplicadas
- [ ] Tests unitarios escritos
- [ ] Documentación actualizada
- [ ] Seguridad revisada
- [ ] Performance validada

### Checklist de Pull Request
- [ ] Título descriptivo en español
- [ ] Descripción completa de cambios
- [ ] Tests pasan en CI/CD
- [ ] Cobertura de código mantenida
- [ ] Revisión de seguridad completada
- [ ] Documentación actualizada

### Checklist de Release
- [ ] Todas las reglas cumplidas
- [ ] Tests de integración pasando
- [ ] Auditoría de seguridad completada
- [ ] Performance benchmarks validados
- [ ] Documentación de usuario actualizada

## 🆘 Soporte y Recursos

### Contactos
- **Tech Lead**: Responsable de arquitectura y estándares técnicos
- **Security Officer**: Responsable de seguridad y privacidad
- **ML Engineer**: Responsable de modelos y pipelines ML
- **DevOps Engineer**: Responsable de CI/CD y deployment

### Recursos Adicionales
- [TensorFlow.js Documentation](https://www.tensorflow.org/js)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [GDPR Compliance Guide](https://gdpr.eu/)
- [Ethical AI Guidelines](https://ai.google/principles/)

### Herramientas Recomendadas
- **IDE**: Visual Studio Code con extensiones TypeScript y ESLint
- **Testing**: Jest para tests unitarios, Cypress para E2E
- **Security**: Snyk para análisis de vulnerabilidades
- **Performance**: TensorFlow.js Profiler para optimización ML

---

## 📝 Historial de Cambios

### v1.0.0 (2024-01-15)
- ✅ Creación inicial de todas las reglas del proyecto
- ✅ Implementación de estándares de desarrollo TypeScript
- ✅ Definición de reglas ML y seguridad
- ✅ Establecimiento de estructura de proyecto
- ✅ Configuración de workflow Git

---

**El cumplimiento de estas reglas es obligatorio para todos los contribuidores del proyecto Facial AI. La calidad, seguridad y ética son nuestras prioridades principales.**