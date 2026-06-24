import type { Page } from '@playwright/test';
import { MediaComponent } from '../components/MediaComponent';
import { PageAssertions } from '../core/PageAssertions';

export class MediaFlow {
  private readonly assertions: PageAssertions;
  private readonly media: MediaComponent;

  constructor(private readonly page: Page) {
    this.assertions = new PageAssertions(page);
    this.media = new MediaComponent(page);
  }

  async expectMediaIsHealthy(): Promise<void> {
    await this.assertions.expectNoBrokenImages();
    await this.media.expectImagesHaveUsefulAltWhenDecorativeIsNotObvious();
  }
}
