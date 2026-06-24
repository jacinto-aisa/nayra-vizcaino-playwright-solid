import { expect, type Page } from '@playwright/test';
import { PageAssertions } from '../core/PageAssertions';

export class QualityFlow {
  private readonly assertions: PageAssertions;

  constructor(private readonly page: Page) {
    this.assertions = new PageAssertions(page);
  }

  async expectBasicTechnicalQuality(consoleErrors: string[]): Promise<void> {
    await this.assertions.expectNoCriticalConsoleErrors(consoleErrors);
    await this.assertions.expectNoBrokenImages();
    await this.assertions.expectBasicSeoSignals();

    const duplicateIds = await this.page.locator('[id]').evaluateAll((nodes) => {
      const seen = new Set<string>();
      const duplicates = new Set<string>();
      for (const node of nodes) {
        const id = node.getAttribute('id');
        if (!id) continue;
        if (seen.has(id)) duplicates.add(id);
        seen.add(id);
      }
      return Array.from(duplicates);
    });

    expect.soft(duplicateIds, `IDs duplicados: ${duplicateIds.join(', ')}`).toEqual([]);
  }
}
