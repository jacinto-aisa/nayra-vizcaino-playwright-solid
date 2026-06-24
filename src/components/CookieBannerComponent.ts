import type { Page } from '@playwright/test';

export class CookieBannerComponent {
  constructor(private readonly page: Page) {}

  async acceptIfVisible(): Promise<void> {
    const acceptButton = this.page
      .getByRole('button', { name: /acept|accept|ok|entendido|agree|consent/i })
      .or(this.page.locator('button:has-text("Aceptar"), button:has-text("Accept"), a:has-text("Aceptar")'))
      .first();

    if (await acceptButton.isVisible({ timeout: 2_000 }).catch(() => false)) {
      await acceptButton.click();
    }
  }
}
