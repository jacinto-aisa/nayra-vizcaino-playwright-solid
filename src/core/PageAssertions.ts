import { expect, type Page } from '@playwright/test';

export class PageAssertions {
  constructor(private readonly page: Page) {}

  async expectPageIsUsable(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
    await expect(this.page.locator('body')).toBeVisible();

    const title = await this.page.title();
    expect.soft(title.trim().length, 'La página debería tener un title no vacío').toBeGreaterThan(0);

    const bodyText = await this.page.locator('body').innerText({ timeout: 5_000 }).catch(() => '');
    expect.soft(bodyText.trim().length, 'La página debería tener texto visible').toBeGreaterThan(20);
    expect.soft(bodyText, 'No debería mostrarse una página de error típica').not.toMatch(/404|not found|forbidden|fatal error/i);
  }

  async expectNoCriticalConsoleErrors(errors: string[]): Promise<void> {
    const relevantErrors = errors.filter((error) => !/favicon|blocked|third-party|analytics/i.test(error));
    expect.soft(relevantErrors, `Errores JS relevantes: ${relevantErrors.join('\n')}`).toEqual([]);
  }

  async expectNoBrokenImages(): Promise<void> {
    const brokenImages = await this.page.locator('img').evaluateAll((images) =>
      images
        .map((image) => {
          const img = image as HTMLImageElement;
          return {
            src: img.currentSrc || img.src,
            alt: img.alt,
            complete: img.complete,
            naturalWidth: img.naturalWidth
          };
        })
        .filter((image) => image.src && image.complete && image.naturalWidth === 0)
    );

    expect.soft(brokenImages, `Imágenes rotas: ${JSON.stringify(brokenImages, null, 2)}`).toEqual([]);
  }

  async expectBasicSeoSignals(): Promise<void> {
    const h1Count = await this.page.locator('h1').count();
    const metaDescription = await this.page.locator('meta[name="description"]').getAttribute('content').catch(() => null);

    expect.soft(h1Count, 'Se recomienda tener al menos un h1').toBeGreaterThanOrEqual(1);
    expect
      .soft((metaDescription ?? '').trim().length, 'Se recomienda meta description descriptiva')
      .toBeGreaterThan(30);
  }
}
