import type { Page } from '@playwright/test';
import type { Loadable } from '../contracts/Loadable';
import { CookieBannerComponent } from '../components/CookieBannerComponent';
import { PageAssertions } from '../core/PageAssertions';

export abstract class BasePage implements Loadable {
  protected readonly assertions: PageAssertions;
  readonly cookies: CookieBannerComponent;

  protected constructor(protected readonly page: Page) {
    this.assertions = new PageAssertions(page);
    this.cookies = new CookieBannerComponent(page);
  }

  async goto(path = '.'): Promise<void> {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
    await this.cookies.acceptIfVisible();
  }

  async expectLoaded(): Promise<void> {
    await this.assertions.expectPageIsUsable();
  }

  async title(): Promise<string> {
    return this.page.title();
  }

  async url(): Promise<string> {
    return this.page.url();
  }
}
