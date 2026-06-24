import fs from 'node:fs';
import path from 'node:path';
import { chromium } from '@playwright/test';
import { appConfig } from '../src/config/app.config';
import { NavigationCrawler } from '../src/core/NavigationCrawler';
import { sanitizeFilename } from '../src/utils/normalize-url';
import { ensureDir, writeText } from '../src/utils/reporting';

async function main() {
  fs.rmSync('.quality', { recursive: true, force: true });
  ensureDir('.quality/html');
  ensureDir('.quality/css');

  const browser = await chromium.launch();
  const page = await browser.newPage({ ignoreHTTPSErrors: true });
  await page.goto(appConfig.baseURL, { waitUntil: 'domcontentloaded' });

  const crawler = new NavigationCrawler(page);
  const links = [
    { href: appConfig.baseURL, text: 'home', sourceUrl: appConfig.baseURL, isExternal: false },
    ...(await crawler.discoverInternalLinks(appConfig.maxQualityPagesToCapture - 1))
  ];

  let cssIndex = 0;

  for (const link of links) {
    await page.goto(link.href, { waitUntil: 'domcontentloaded' });
    const fileBase = sanitizeFilename(link.href) || `page-${links.indexOf(link)}`;
    writeText(path.join('.quality/html', `${fileBase}.html`), await page.content());

    const inlineStyles = await page.locator('style').evaluateAll((nodes) => nodes.map((node) => node.textContent ?? ''));
    for (const css of inlineStyles.filter(Boolean)) {
      writeText(path.join('.quality/css', `inline-${cssIndex++}.css`), css);
    }

    const cssUrls = await page.locator('link[rel="stylesheet"][href]').evaluateAll((nodes) =>
      nodes.map((node) => (node as HTMLLinkElement).href)
    );

    for (const cssUrl of cssUrls) {
      try {
        const response = await page.request.get(cssUrl, { timeout: 10_000 });
        if (response.ok()) {
          writeText(path.join('.quality/css', `stylesheet-${cssIndex++}.css`), await response.text());
        }
      } catch {
        // No rompemos la captura por una hoja externa inaccesible.
      }
    }
  }

  await browser.close();
  console.log('Assets de calidad capturados en .quality/');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
