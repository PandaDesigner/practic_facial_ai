/**
 * Configuración global para las pruebas
 * Global test setup configuration
 */

// Configurar timeout global para pruebas
jest.setTimeout(30000);

// Mock de console para pruebas más limpias
const originalConsole = global.console;

beforeAll(() => {
  global.console = {
    ...originalConsole,
    // Silenciar logs durante las pruebas, excepto errores
    log: jest.fn(),
    debug: jest.fn(),
    info: jest.fn(),
    warn: jest.fn(),
    error: originalConsole.error,
  };
});

afterAll(() => {
  global.console = originalConsole;
});

// Configuración para TensorFlow.js en entorno de pruebas
beforeEach(() => {
  // Limpiar mocks antes de cada prueba
  jest.clearAllMocks();
});

afterEach(() => {
  // Limpiar recursos después de cada prueba
  if (typeof global.gc === "function") {
    global.gc();
  }
});