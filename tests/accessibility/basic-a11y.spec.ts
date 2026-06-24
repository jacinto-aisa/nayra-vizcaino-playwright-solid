import { test } from '../../src/fixtures/app.fixtures';

test.describe('Accesibilidad', () => {
  test('la home no debería tener violaciones serias o críticas de accesibilidad', async ({ homePage, accessibilityFlow }) => {
    await homePage.goto();
    await accessibilityFlow.expectNoSeriousAccessibilityViolations();
  });
});
