import { expect, type Page } from '@playwright/test';
import { appConfig } from '../config/app.config';
import { NavigationCrawler, type LinkDescriptor } from '../core/NavigationCrawler';
import { PageAssertions } from '../core/PageAssertions';

export class NavigationFlow {
  private readonly crawler: NavigationCrawler;
  private readonly assertions: PageAssertions;

  constructor(private readonly page: Page) {
    this.crawler = new NavigationCrawler(page);
    this.assertions = new PageAssertions(page);
  }

  async discoverInternalLinks(limit = appConfig.maxPagesToCheck): Promise<LinkDescriptor[]> {
    return this.crawler.discoverInternalLinks(limit);
  }

  async expectMainInternalLinksWork(limit = appConfig.maxPagesToCheck): Promise<void> {
    const homeUrl = this.page.url();
    const links = await this.discoverInternalLinks(limit);

    expect.soft(links.length, 'La web debería tener enlaces internos navegables').toBeGreaterThan(0);

    for (const link of links) {
      await this.page.goto(link.href, { waitUntil: 'domcontentloaded' });
      await this.assertions.expectPageIsUsable();
    }

    await this.page.goto(homeUrl, { waitUntil: 'domcontentloaded' });
  }
}
