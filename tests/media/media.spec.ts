import { test } from '../../src/fixtures/app.fixtures';

test.describe('Media', () => {
  test('las imágenes y recursos visuales principales están sanos', async ({ homePage, mediaFlow }) => {
    await homePage.goto();
    await mediaFlow.expectMediaIsHealthy();
  });
});
