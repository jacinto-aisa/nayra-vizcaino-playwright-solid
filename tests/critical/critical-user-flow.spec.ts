import { test } from '../../src/fixtures/app.fixtures';

test.describe('Crítico | recorrido mínimo de usuario', () => {
  test('un usuario puede entrar, ver la home y encontrar navegación', async ({ homePage }) => {
    await homePage.goto();
    await homePage.expectHomeContent();
    await homePage.navigation.expectHasUsableLinks();
  });
});
