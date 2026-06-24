import { expect, type Page } from '@playwright/test';
import { BaseComponent } from './BaseComponent';

export class NavigationComponent extends BaseComponent {
  constructor(page: Page) {
    super(page, page.locator('nav, [role="navigation"], header').first());
  }

  async expectHasUsableLinks(): Promise<void> {
    const links = this.links();
    const count = await links.count();
    expect.soft(count, 'Debería existir al menos un enlace navegable').toBeGreaterThan(0);

    for (let index = 0; index < Math.min(count, 5); index++) {
      const href = await links.nth(index).getAttribute('href');
      expect.soft(href, `El enlace ${index} debería tener href`).toBeTruthy();
    }
  }
}
