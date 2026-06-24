# Laboratorio para alumnos: Playwright + SOLID + patrones

## Objetivo

Tomar una web real y convertirla en una suite profesional de pruebas E2E usando Playwright.

## Parte 1. Preparar entorno

```bash
npm install
npx playwright install
npm run test:critical
```

## Parte 2. Descubrir la web

```bash
npm run discover
```

Abre el fichero:

```text
reports/discovery/site-inventory.md
```

Responde:

1. ¿Cuántos enlaces internos hay?
2. ¿Cuántos formularios se detectan?
3. ¿Cuántas imágenes hay?
4. ¿Hay botones o CTAs?
5. ¿Qué partes parecen críticas para el usuario?

## Parte 3. Entender POM

Abre:

```text
src/pages/HomePage.ts
```

Ejercicio:

- Añade un método `expectHasMainHeading()`.
- Úsalo en `tests/critical/homepage.critical.spec.ts`.

## Parte 4. Entender COM

Abre:

```text
src/components/HeaderComponent.ts
src/components/FooterComponent.ts
```

Ejercicio:

- Añade una comprobación de menú principal.
- Añade otra comprobación de enlaces del footer.

## Parte 5. Entender fixtures

Abre:

```text
src/fixtures/app.fixtures.ts
```

Ejercicio:

- Añade un nuevo fixture llamado `mediaFlow`.
- Crea un test que lo use.

## Parte 6. Entender flows

Abre:

```text
src/flows/NavigationFlow.ts
```

Ejercicio:

- Cambia el límite de páginas con `MAX_PAGES_TO_CHECK=5`.
- Ejecuta el test de navegación.

## Parte 7. Calidad y CI/CD

Ejecuta:

```bash
npm run quality
```

Después revisa:

```text
.github/workflows/
```

Pregunta de reflexión:

- ¿Por qué se separa calidad HTML/CSS/JS de E2E?
- ¿Por qué CodeQL y Sonar no sustituyen a Playwright?
- ¿Qué aporta una pipeline de seguridad de GitHub Actions?
