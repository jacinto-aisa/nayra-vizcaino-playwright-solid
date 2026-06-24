import { test as base, expect } from '@playwright/test';
import { AccessibilityFlow } from '../flows/AccessibilityFlow';
import { CriticalUserFlow } from '../flows/CriticalUserFlow';
import { FormsFlow } from '../flows/FormsFlow';
import { MediaFlow } from '../flows/MediaFlow';
import { NavigationFlow } from '../flows/NavigationFlow';
import { QualityFlow } from '../flows/QualityFlow';
import { HomePage } from '../pages/HomePage';

export interface AppFixtures {
  homePage: HomePage;
  criticalUserFlow: CriticalUserFlow;
  navigationFlow: NavigationFlow;
  formsFlow: FormsFlow;
  mediaFlow: MediaFlow;
  accessibilityFlow: AccessibilityFlow;
  qualityFlow: QualityFlow;
  consoleErrors: string[];
}

export const test = base.extend<AppFixtures>({
  consoleErrors: async ({ page }, use) => {
    const errors: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'error') {
        errors.push(message.text());
      }
    });
    page.on('pageerror', (error) => errors.push(error.message));
    await use(errors);
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  criticalUserFlow: async ({ page }, use) => {
    await use(new CriticalUserFlow(page));
  },
  navigationFlow: async ({ page }, use) => {
    await use(new NavigationFlow(page));
  },
  formsFlow: async ({ page }, use) => {
    await use(new FormsFlow(page));
  },
  mediaFlow: async ({ page }, use) => {
    await use(new MediaFlow(page));
  },
  accessibilityFlow: async ({ page }, use) => {
    await use(new AccessibilityFlow(page));
  },
  qualityFlow: async ({ page }, use) => {
    await use(new QualityFlow(page));
  }
});

export { expect };
