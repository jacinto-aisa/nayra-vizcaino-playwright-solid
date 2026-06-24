import { expect, type Page } from '@playwright/test';
import { LocatorFactory } from '../core/LocatorFactory';
import { BaseComponent } from './BaseComponent';

export class FooterComponent extends BaseComponent {
  constructor(page: Page) {
    const factory = new LocatorFactory(page);
    super(page, factory.footer());
  }

  async expectFooterLinksIfPresent(): Promise<void> {
    if (!(await this.isPresent())) {
      expect.soft(false, 'No se ha detectado footer. Puede ser correcto, pero conviene revisarlo manualmente.').toBeTruthy();
      return;
    }

    await this.expectVisibleIfPresent();
    const linkCount = await this.links().count();
    expect.soft(linkCount, 'El footer suele contener contacto, redes o legales').toBeGreaterThanOrEqual(1);
  }
}
