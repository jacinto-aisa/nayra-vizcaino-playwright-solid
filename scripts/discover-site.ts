import { chromium } from '@playwright/test';
import { appConfig } from '../src/config/app.config';
import { FormInteractor } from '../src/core/FormInteractor';
import { NavigationCrawler } from '../src/core/NavigationCrawler';
import { writeJson, writeText } from '../src/utils/reporting';

async function main() {
  const browser = await chromium.launch();
  const page = await browser.newPage({ baseURL: appConfig.baseURL, ignoreHTTPSErrors: true });

  await page.goto(appConfig.baseURL, { waitUntil: 'domcontentloaded' });

  const crawler = new NavigationCrawler(page);
  const formInteractor = new FormInteractor(page);

  const links = await crawler.discoverLinks(appConfig.maxPagesToCheck);
  const forms = await formInteractor.discoverForms();
  const images = await page.locator('img').evaluateAll((nodes) =>
    nodes.map((node) => {
      const image = node as HTMLImageElement;
      return {
        src: image.currentSrc || image.src,
        alt: image.alt,
        width: image.naturalWidth,
        height: image.naturalHeight
      };
    })
  );
  const buttons = await page.locator('button, input[type="submit"], input[type="button"], [role="button"], .btn, .button').evaluateAll((nodes) =>
    nodes.map((node) => ({
      text: (node.textContent || node.getAttribute('value') || node.getAttribute('aria-label') || '').trim(),
      tag: node.tagName.toLowerCase()
    }))
  );
  const headings = await page.locator('h1,h2,h3').evaluateAll((nodes) =>
    nodes.map((node) => ({ level: node.tagName.toLowerCase(), text: (node.textContent || '').trim() }))
  );

  const inventory = {
    generatedAt: new Date().toISOString(),
    baseURL: appConfig.baseURL,
    title: await page.title(),
    links,
    forms,
    images,
    buttons,
    headings
  };

  writeJson('reports/discovery/site-inventory.json', inventory);

  const markdown = [
    '# Inventario de la web',
    '',
    `Generado: ${inventory.generatedAt}`,
    `Base URL: ${inventory.baseURL}`,
    `Título: ${inventory.title}`,
    '',
    '## Enlaces',
    '',
    ...links.map((link) => `- ${link.isExternal ? 'Externo' : 'Interno'}: [${link.text || link.href}](${link.href})`),
    '',
    '## Formularios',
    '',
    forms.length === 0 ? '- No se detectan formularios.' : '',
    ...forms.map((form) =>
      [`### Formulario ${form.index + 1}`, `- action: ${form.action ?? 'sin action'}`, `- method: ${form.method}`, `- controles: ${form.inputs.length}`].join('\n')
    ),
    '',
    '## Imágenes',
    '',
    `Total: ${images.length}`,
    ...images.slice(0, 30).map((image) => `- ${image.alt || 'sin alt'} — ${image.src}`),
    '',
    '## Botones / CTAs',
    '',
    buttons.length === 0 ? '- No se detectan botones claros.' : '',
    ...buttons.map((button) => `- ${button.tag}: ${button.text || 'sin texto'}`),
    '',
    '## Headings',
    '',
    ...headings.map((heading) => `- ${heading.level}: ${heading.text}`)
  ].filter(Boolean).join('\n');

  writeText('reports/discovery/site-inventory.md', markdown);
  await browser.close();

  console.log('Inventario generado en reports/discovery/site-inventory.md');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
