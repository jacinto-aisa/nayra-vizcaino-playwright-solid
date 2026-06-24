import { expect, type Locator, type Page } from '@playwright/test';
import type { ComponentContract } from '../contracts/ComponentContract';

export abstract class BaseComponent implements ComponentContract {
  protected constructor(
    protected readonly page: Page,
    protected readonly root: Locator
  ) {}

  async isPresent(): Promise<boolean> {
    return (await this.root.count()) > 0;
  }

  async expectVisibleIfPresent(): Promise<void> {
    if (await this.isPresent()) {
      await expect(this.root.first()).toBeVisible();
    }
  }

  protected links(): Locator {
    return this.root.locator('a[href]');
  }
}
