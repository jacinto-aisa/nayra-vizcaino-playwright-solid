import { expect, type Page } from '@playwright/test';
import { LocatorFactory } from '../core/LocatorFactory';
import { BaseComponent } from './BaseComponent';

export class HeaderComponent extends BaseComponent {
  constructor(page: Page) {
    const factory = new LocatorFactory(page);
    super(page, factory.header());
  }

  async expectNavigationIfPresent(): Promise<void> {
    if (!(await this.isPresent())) {
      expect.soft(false, 'No se ha detectado header/nav. Revisar si la web usa otro componente de navegación.').toBeTruthy();
      return;
    }

    await this.expectVisibleIfPresent();
    const linkCount = await this.links().count();
    expect.soft(linkCount, 'La cabecera debería tener enlaces de navegación o marca').toBeGreaterThanOrEqual(1);
  }
}
