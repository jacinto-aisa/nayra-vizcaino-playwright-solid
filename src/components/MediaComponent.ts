import { expect, type Page } from '@playwright/test';
import { LocatorFactory } from '../core/LocatorFactory';
import { BaseComponent } from './BaseComponent';

export class MediaComponent extends BaseComponent {
  constructor(page: Page) {
    const factory = new LocatorFactory(page);
    super(page, factory.mainContent());
  }

  async expectImagesHaveUsefulAltWhenDecorativeIsNotObvious(): Promise<void> {
    const images = await this.page.locator('img').evaluateAll((nodes) =>
      nodes.map((node) => {
        const image = node as HTMLImageElement;
        return {
          src: image.currentSrc || image.src,
          alt: image.alt,
          role: image.getAttribute('role'),
          ariaHidden: image.getAttribute('aria-hidden')
        };
      })
    );

    if (images.length === 0) {
      expect.soft(images.length, 'No hay imágenes que validar').toBe(0);
      return;
    }

    const informativeWithoutAlt = images.filter((image) => !image.alt && image.role !== 'presentation' && image.ariaHidden !== 'true');
    const ratioWithAlt = (images.length - informativeWithoutAlt.length) / images.length;

    expect
      .soft(ratioWithAlt, `Imágenes sin alt informativo: ${JSON.stringify(informativeWithoutAlt, null, 2)}`)
      .toBeGreaterThanOrEqual(0.7);
  }
}
