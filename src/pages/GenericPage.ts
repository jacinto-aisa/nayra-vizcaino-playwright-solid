import type { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class GenericPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async gotoAbsolute(url: string): Promise<void> {
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });
    await this.cookies.acceptIfVisible();
  }
}
