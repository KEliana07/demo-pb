import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  // Tiempo máximo de ejecución de cada prueba
  timeout: 30000,

  // Tiempo máximo de espera de las assertions
  expect: {
    timeout: 10000
  },

  // Ubicación de los archivos de prueba
  testDir: './tests',

  // Ejecutar inicialmente un worker
  workers: 1,
  fullyParallel: false,

  // Reportes
reporter: [
  ['list'],
  ['html', { open: 'never' }]
],

  use: {

    // Tiempo máximo para acciones
    actionTimeout: 15000,

    // Idioma del navegador
   // locale: 'es-ES',

    // Atributo personalizado para los test IDs
    testIdAttribute: 'data-test',

    // Capturar trazas cuando falle una prueba
    trace: 'retain-on-failure',

    // Captura de pantalla cuando falle
    screenshot: 'only-on-failure',

    // Ejecución sin mostrar navegador por defecto
    headless: true,

  },

  // Navegador
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },
  ],

});

