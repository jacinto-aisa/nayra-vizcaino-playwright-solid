import { test } from '../../src/fixtures/app.fixtures';

test.describe('Calidad visible desde navegador', () => {
  test('la página no muestra errores técnicos básicos', async ({ homePage, qualityFlow, consoleErrors }) => {
    await homePage.goto();
    await qualityFlow.expectBasicTechnicalQuality(consoleErrors);
  });
});
