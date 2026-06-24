import { expect, type Page } from '@playwright/test';
import { FooterComponent } from '../components/FooterComponent';
import { HeaderComponent } from '../components/HeaderComponent';
import { MediaComponent } from '../components/MediaComponent';
import { NavigationComponent } from '../components/NavigationComponent';
import { LocatorFactory } from '../core/LocatorFactory';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly header: HeaderComponent;
  readonly footer: FooterComponent;
  readonly navigation: NavigationComponent;
  readonly media: MediaComponent;
  private readonly locators: LocatorFactory;

  constructor(page: Page) {
    super(page);
    this.header = new HeaderComponent(page);
    this.footer = new FooterComponent(page);
    this.navigation = new NavigationComponent(page);
    this.media = new MediaComponent(page);
    this.locators = new LocatorFactory(page);
  }

  async expectHomeContent(): Promise<void> {
    await this.expectLoaded();
    await expect(this.locators.mainContent()).toBeVisible();

    const ctaCount = await this.locators.callToActionCandidates().count();
    expect.soft(ctaCount, 'La home debería tener enlaces, botones o llamadas a la acción').toBeGreaterThan(0);
  }

  async expectMainHeadingIfPresent(): Promise<void> {
    const h1 = this.page.locator('h1').first();
    if ((await h1.count()) > 0) {
      await expect(h1).toBeVisible();
    } else {
      expect.soft(false, 'No hay h1 visible. Recomendación SEO/accesibilidad.').toBeTruthy();
    }
  }
}
