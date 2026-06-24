import { expect, type Locator, type Page } from '@playwright/test';
import { BaseComponent } from './BaseComponent';

export class FormComponent extends BaseComponent {
  constructor(page: Page, form: Locator) {
    super(page, form);
  }

  async expectAccessibleControls(): Promise<void> {
    const controls = this.root.locator('input, textarea, select');
    const count = await controls.count();
    expect.soft(count, 'Un formulario debería tener controles').toBeGreaterThan(0);

    for (let index = 0; index < count; index++) {
      const control = controls.nth(index);
      const type = await control.getAttribute('type');
      if (type === 'hidden') {
        continue;
      }

      const name = await control.getAttribute('name');
      const id = await control.getAttribute('id');
      const ariaLabel = await control.getAttribute('aria-label');
      const placeholder = await control.getAttribute('placeholder');
      const hasAccessibleSignal = Boolean(name || id || ariaLabel || placeholder);
      expect.soft(hasAccessibleSignal, `El control ${index} debería poder identificarse`).toBeTruthy();
    }
  }
}
