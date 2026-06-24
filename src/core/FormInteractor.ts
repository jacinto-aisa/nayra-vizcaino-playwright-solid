import { expect, type Locator, type Page } from '@playwright/test';
import { safeTestData } from '../data/safe-test-data';

export interface FormDescriptor {
  index: number;
  action: string | null;
  method: string;
  inputs: Array<{
    name: string | null;
    type: string;
    placeholder: string | null;
    required: boolean;
    label: string | null;
  }>;
}

export class FormInteractor {
  constructor(private readonly page: Page) {}

  async discoverForms(): Promise<FormDescriptor[]> {
    return this.page.locator('form').evaluateAll((forms) =>
      forms.map((form, index) => {
        const f = form as HTMLFormElement;
        const controls = Array.from(f.querySelectorAll('input, textarea, select')) as Array<
          HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >;

        return {
          index,
          action: f.getAttribute('action'),
          method: (f.getAttribute('method') || 'get').toLowerCase(),
          inputs: controls.map((control) => {
            const id = control.getAttribute('id');
            const label = id ? f.querySelector(`label[for="${CSS.escape(id)}"]`)?.textContent?.trim() ?? null : null;
            return {
              name: control.getAttribute('name'),
              type: control.getAttribute('type') || control.tagName.toLowerCase(),
              placeholder: control.getAttribute('placeholder'),
              required: control.hasAttribute('required'),
              label
            };
          })
        };
      })
    );
  }

  async fillSafely(form: Locator): Promise<void> {
    const controls = form.locator('input, textarea, select');
    const count = await controls.count();

    for (let index = 0; index < count; index++) {
      const control = controls.nth(index);
      if (!(await control.isVisible().catch(() => false))) {
        continue;
      }

      const tagName = (await control.evaluate((element) => element.tagName.toLowerCase())) as string;
      const type = ((await control.getAttribute('type')) || tagName).toLowerCase();
      const name = ((await control.getAttribute('name')) || '').toLowerCase();
      const placeholder = ((await control.getAttribute('placeholder')) || '').toLowerCase();
      const labelSignal = `${name} ${placeholder}`;

      if (tagName === 'select') {
        const options = await control.locator('option').evaluateAll((options) =>
          options.map((option) => ({ value: (option as HTMLOptionElement).value, disabled: (option as HTMLOptionElement).disabled }))
        );
        const option = options.find((item) => item.value && !item.disabled);
        if (option) {
          await control.selectOption(option.value);
        }
        continue;
      }

      if (type === 'checkbox') {
        await control.check({ force: true }).catch(() => undefined);
        continue;
      }

      if (type === 'radio') {
        const checked = await control.isChecked().catch(() => false);
        if (!checked) {
          await control.check({ force: true }).catch(() => undefined);
        }
        continue;
      }

      if (['hidden', 'submit', 'button', 'reset', 'file', 'image'].includes(type)) {
        continue;
      }

      if (type === 'email' || /mail|correo/.test(labelSignal)) {
        await control.fill(safeTestData.email);
      } else if (type === 'tel' || /phone|tel|móvil|movil|telefono|teléfono/.test(labelSignal)) {
        await control.fill(safeTestData.phone);
      } else if (/asunto|subject/.test(labelSignal)) {
        await control.fill(safeTestData.subject);
      } else if (tagName === 'textarea' || /mensaje|message|comentario|consulta/.test(labelSignal)) {
        await control.fill(safeTestData.message);
      } else if (/apellido|surname|last/.test(labelSignal)) {
        await control.fill(safeTestData.lastName);
      } else if (/nombre|name|first/.test(labelSignal)) {
        await control.fill(safeTestData.name);
      } else {
        await control.fill('Dato de prueba Playwright');
      }
    }
  }

  async expectHtml5ValidationCanBeEvaluated(form: Locator): Promise<void> {
    const validity = await form.evaluate((element) => {
      const f = element as HTMLFormElement;
      return {
        hasCheckValidity: typeof f.checkValidity === 'function',
        valid: typeof f.checkValidity === 'function' ? f.checkValidity() : true,
        requiredControls: Array.from(f.querySelectorAll('[required]')).length
      };
    });

    expect.soft(validity.hasCheckValidity, 'El formulario debería soportar validación HTML5').toBeTruthy();
  }
}
