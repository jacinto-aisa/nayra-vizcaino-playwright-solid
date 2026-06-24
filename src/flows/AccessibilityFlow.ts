import { expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { appConfig } from '../config/app.config';

export class AccessibilityFlow {
  constructor(private readonly page: Page) {}

  async expectNoSeriousAccessibilityViolations(): Promise<void> {
    const results = await new AxeBuilder({ page: this.page }).analyze();
    const serious = results.violations.filter((violation) => ['critical', 'serious'].includes(violation.impact ?? ''));

    if (appConfig.a11yStrict) {
      expect(serious, JSON.stringify(serious, null, 2)).toEqual([]);
    } else {
      expect.soft(serious, JSON.stringify(serious, null, 2)).toEqual([]);
    }
  }
}
