import { test } from '../../src/fixtures/app.fixtures';

test.describe('Formularios', () => {
  test('los formularios visibles pueden rellenarse de forma segura sin enviar datos reales', async ({ homePage, formsFlow }) => {
    await homePage.goto();
    await formsFlow.expectFormsAreInteractableWithoutSubmitting();
  });
});
