import { expect, type Page } from '@playwright/test';
import { FormComponent } from '../components/FormComponent';
import { FormInteractor } from '../core/FormInteractor';

export class FormsFlow {
  private readonly interactor: FormInteractor;

  constructor(private readonly page: Page) {
    this.interactor = new FormInteractor(page);
  }

  async discoverForms() {
    return this.interactor.discoverForms();
  }

  async expectFormsAreInteractableWithoutSubmitting(): Promise<void> {
    const forms = this.page.locator('form');
    const count = await forms.count();

    if (count === 0) {
      expect.soft(count, 'No se han detectado formularios en esta página').toBe(0);
      return;
    }

    for (let index = 0; index < count; index++) {
      const form = forms.nth(index);
      const component = new FormComponent(this.page, form);
      await component.expectAccessibleControls();
      await this.interactor.fillSafely(form);
      await this.interactor.expectHtml5ValidationCanBeEvaluated(form);
    }
  }
}
