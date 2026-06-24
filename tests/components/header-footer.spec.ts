import { test } from '../../src/fixtures/app.fixtures';

test.describe('Componentes | Header y footer', () => {
  test('header/nav y footer se comportan como componentes reutilizables', async ({ homePage }) => {
    await homePage.goto();
    await homePage.header.expectNavigationIfPresent();
    await homePage.footer.expectFooterLinksIfPresent();
  });
});
