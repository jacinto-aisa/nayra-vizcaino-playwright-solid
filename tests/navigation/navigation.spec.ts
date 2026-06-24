import { test, expect } from '../../src/fixtures/app.fixtures';
import { appConfig } from '../../src/config/app.config';

test.describe('Navegación', () => {
  test('los principales enlaces internos cargan páginas utilizables', async ({ homePage, navigationFlow }) => {
    await homePage.goto();
    await navigationFlow.expectMainInternalLinksWork(appConfig.maxPagesToCheck);
  });

  test('la web expone enlaces internos detectables', async ({ homePage, navigationFlow }) => {
    await homePage.goto();
    const links = await navigationFlow.discoverInternalLinks();
    expect.soft(links.length).toBeGreaterThan(0);
    expect.soft(links.every((link) => link.href.startsWith('http'))).toBeTruthy();
  });
});
