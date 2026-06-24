import type { Locator, Page } from '@playwright/test';

export class LocatorFactory {
  constructor(private readonly page: Page) {}

  mainContent(): Locator {
    return this.page.locator('main, [role="main"], body').first();
  }

  header(): Locator {
    return this.page.locator('header, [role="banner"], nav').first();
  }

  footer(): Locator {
    return this.page.locator('footer, [role="contentinfo"]').first();
  }

  navigationLinks(): Locator {
    return this.page.locator('nav a[href], header a[href], [role="navigation"] a[href]');
  }

  callToActionCandidates(): Locator {
    return this.page.locator(
      'a[href], button, input[type="submit"], input[type="button"], [role="button"], .btn, .button, .cta'
    );
  }

  forms(): Locator {
    return this.page.locator('form');
  }

  images(): Locator {
    return this.page.locator('img');
  }

  async firstExisting(locators: Locator[]): Promise<Locator | null> {
    for (const locator of locators) {
      if ((await locator.count()) > 0) {
        return locator.first();
      }
    }

    return null;
  }
}
