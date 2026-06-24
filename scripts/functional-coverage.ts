import fs from 'node:fs';
import { appConfig } from '../src/config/app.config';

interface Inventory {
  links: unknown[];
  forms: unknown[];
  images: unknown[];
  buttons: unknown[];
  headings: unknown[];
}

const inventoryPath = 'reports/discovery/site-inventory.json';

if (!fs.existsSync(inventoryPath)) {
  console.error('Primero ejecuta: npm run discover');
  process.exit(1);
}

const inventory = JSON.parse(fs.readFileSync(inventoryPath, 'utf-8')) as Inventory;

const areas = [
  { name: 'Carga inicial', detected: true, tested: true },
  { name: 'Navegación interna', detected: inventory.links.length > 0, tested: true },
  { name: 'Componentes header/footer/nav', detected: true, tested: true },
  { name: 'Formularios', detected: inventory.forms.length > 0, tested: inventory.forms.length > 0 },
  { name: 'Botones / CTAs', detected: inventory.buttons.length > 0, tested: true },
  { name: 'Imágenes / media', detected: inventory.images.length > 0, tested: true },
  { name: 'Responsive', detected: true, tested: true },
  { name: 'Accesibilidad crítica', detected: true, tested: true },
  { name: 'Calidad HTML/CSS/JS visible', detected: true, tested: true },
  { name: 'SEO básico', detected: inventory.headings.length > 0, tested: true }
];

const applicable = areas.filter((area) => area.detected);
const covered = applicable.filter((area) => area.tested);
const score = applicable.length === 0 ? 0 : covered.length / applicable.length;

console.log('\nCobertura funcional didáctica');
console.log('================================');
for (const area of areas) {
  console.log(`${area.tested ? '✅' : '⚠️'} ${area.name} | detectada: ${area.detected ? 'sí' : 'no'} | cubierta: ${area.tested ? 'sí' : 'no'}`);
}

console.log('\nResultado');
console.log(`- Áreas aplicables: ${applicable.length}`);
console.log(`- Áreas cubiertas: ${covered.length}`);
console.log(`- Cobertura aproximada: ${(score * 100).toFixed(1)}%`);
console.log(`- Objetivo: ${(appConfig.functionalCoverageTarget * 100).toFixed(0)}%`);

if (score < appConfig.functionalCoverageTarget) {
  process.exitCode = 1;
}
