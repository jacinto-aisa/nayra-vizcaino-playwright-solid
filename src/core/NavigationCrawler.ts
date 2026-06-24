import type { Page } from '@playwright/test';
import { appConfig } from '../config/app.config';
import { normalizeUrl } from '../utils/normalize-url';

export interface LinkDescriptor {
  text: string;
  href: string;
  sourceUrl: string;
  isExternal: boolean;
}

export class NavigationCrawler {
  constructor(private readonly page: Page) {}

  async discoverLinks(limit = appConfig.maxPagesToCheck): Promise<LinkDescriptor[]> {
    const sourceUrl = this.page.url();
    const baseOrigin = new URL(sourceUrl).origin;

    const rawLinks = await this.page.locator('a[href]').evaluateAll((anchors) =>
      anchors.map((anchor) => {
        const a = anchor as HTMLAnchorElement;
        return {
          text: (a.innerText || a.getAttribute('aria-label') || a.title || '').trim(),
          href: a.href
        };
      })
    );

    const seen = new Set<string>();
    const result: LinkDescriptor[] = [];

    for (const rawLink of rawLinks) {
      const normalized = normalizeUrl(rawLink.href);
      if (!normalized || seen.has(normalized)) {
        continue;
      }

      const parsed = new URL(normalized);
      const isExternal = parsed.origin !== baseOrigin;

      seen.add(normalized);
      result.push({
        text: rawLink.text || parsed.pathname,
        href: normalized,
        sourceUrl,
        isExternal
      });

      if (result.filter((link) => !link.isExternal).length >= limit) {
        break;
      }
    }

    return result;
  }

  async discoverInternalLinks(limit = appConfig.maxPagesToCheck): Promise<LinkDescriptor[]> {
    const links = await this.discoverLinks(limit);
    return links.filter((link) => !link.isExternal).slice(0, limit);
  }
}
