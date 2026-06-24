import type { Page } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

export class CriticalUserFlow {
  private readonly homePage: HomePage;

  constructor(private readonly page: Page) {
    this.homePage = new HomePage(page);
  }

  async openHomeAndValidateCriticalContent(): Promise<void> {
    await this.homePage.goto();
    await this.homePage.expectHomeContent();
    await this.homePage.expectMainHeadingIfPresent();
    await this.homePage.header.expectNavigationIfPresent();
    await this.homePage.footer.expectFooterLinksIfPresent();
  }
}
