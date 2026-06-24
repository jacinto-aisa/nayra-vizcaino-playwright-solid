import { test, expect } from '../../src/fixtures/app.fixtures';

const viewports = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'mobile', width: 390, height: 844 }
];

test.describe('Responsive', () => {
  for (const viewport of viewports) {
    test(`la home es utilizable en ${viewport.name}`, async ({ page, homePage }) => {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await homePage.goto();
      await homePage.expectLoaded();
      await expect(page.locator('body')).toBeVisible();
    });
  }
});
