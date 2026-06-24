import { test, expect } from '../../src/fixtures/app.fixtures';

test.describe('Smoke | disponibilidad básica', () => {
  test('la home carga con contenido visible', async ({ homePage }) => {
    await homePage.goto();
    await homePage.expectLoaded();
    await expect.poll(async () => (await homePage.title()).trim().length).toBeGreaterThan(0);
  });
});
