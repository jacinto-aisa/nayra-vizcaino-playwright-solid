# Proyecto Playwright: cursosnet.net / Nayra Vizcaíno

Proyecto didáctico para enseñar **Playwright profesional** aplicando:

- **SOLID** en la arquitectura de pruebas.
- **Patrones de diseño** aplicados a testing E2E.
- **POM**: Page Object Model.
- **COM**: Component Object Model.
- **Fixtures** como composición de dependencias.
- **Flows** para representar procesos de usuario.
- **GitHub Actions** para seguridad, calidad, CodeQL, SonarQube y E2E.

> Web objetivo: `http://cursosnet.net/nayravizcaino/dos/`

## 1. Instalación

```bash
npm install
npx playwright install
```

Opcionalmente cambia la URL objetivo:

```bash
BASE_URL="http://cursosnet.net/nayravizcaino/dos/" npm test
```

## 2. Comandos principales

```bash
npm run test:critical          # Pruebas críticas
npm run test:e2e               # Toda la suite e2e
npm run test:ui                # Modo UI de Playwright
npm run discover               # Inventario de navegación, formularios, imágenes, CTAs
npm run coverage:functional    # Matriz didáctica de cobertura funcional
npm run quality                # HTML + CSS + JS/TS + Playwright smoke
npm run report                 # Ver informe HTML de Playwright
```

## 3. Estructura del proyecto

```text
src/
  components/   # COM: Header, Footer, navegación, formularios, cookies, media
  config/       # Configuración centralizada
  core/         # Servicios reutilizables: crawler, assertions, formularios
  fixtures/     # Fixtures de Playwright como composición de dependencias
  flows/        # Flujos de usuario: navegación, formularios, media, a11y
  pages/        # POM: BasePage, HomePage, GenericPage
tests/
  critical/     # Pruebas críticas del negocio
  navigation/   # Navegación e integridad de enlaces internos
  forms/        # Formularios y validación HTML5 segura
  components/   # Componentes reutilizables
  media/        # Imágenes, vídeos y recursos
  responsive/   # Desktop, tablet, móvil
  accessibility/# A11y básica con axe
  quality/      # Calidad funcional visible desde navegador
.github/workflows/
  security-actions.yml
  quality-html-css-js-playwright.yml
  code-quality-codeql-sonar.yml
  e2e.yml
```

## 4. Objetivo de cobertura funcional

El proyecto intenta cubrir al menos el **70% de las funcionalidades visibles** de una web pública sin credenciales:

| Área | Qué se comprueba |
|---|---|
| Carga inicial | La home responde, hay contenido visible y no aparece una página de error. |
| Navegación | Enlaces internos descubiertos automáticamente. |
| Componentes | Header, footer, menús, CTAs y bloques reutilizables. |
| Formularios | Existencia, campos, required, accesibilidad básica y datos seguros de prueba. |
| Media | Imágenes rotas, atributos alt y recursos visuales. |
| Responsive | Desktop, tablet y móvil. |
| Accesibilidad | Reglas críticas/serias con axe. |
| Calidad HTML/CSS/JS | HTMLHint, Stylelint, ESLint y smoke Playwright. |

La cobertura exacta se calcula de forma didáctica con:

```bash
npm run discover
npm run coverage:functional
```

## 5. Flujo recomendado para clase

1. Ejecutar `npm run discover` para ver qué detecta Playwright.
2. Abrir `reports/discovery/site-inventory.md`.
3. Ejecutar `npm run test:critical`.
4. Explicar POM con `src/pages/HomePage.ts`.
5. Explicar COM con `src/components/HeaderComponent.ts` y `FooterComponent.ts`.
6. Explicar fixtures con `src/fixtures/app.fixtures.ts`.
7. Explicar flows con `src/flows/NavigationFlow.ts`.
8. Ejecutar `npm run test:ui` para depurar visualmente.
9. Revisar `.github/workflows` para CI/CD.

## 6. Variables de entorno útiles

| Variable | Valor por defecto | Uso |
|---|---:|---|
| `BASE_URL` | `http://cursosnet.net/nayravizcaino/dos/` | URL de la aplicación. |
| `MAX_PAGES_TO_CHECK` | `12` | Límite de páginas internas en navegación. |
| `A11Y_STRICT` | `false` | Si vale `true`, la accesibilidad rompe la build con errores serios. |
| `SONAR_TOKEN` | vacío | Token para ejecutar SonarQube/SonarCloud en GitHub Actions. |
| `SONAR_HOST_URL` | vacío | URL de SonarQube si no se usa SonarCloud. |

## 7. Nota importante

Las pruebas están escritas para ser **educativas y robustas** ante cambios de HTML. Después de ejecutar `npm run discover`, conviene sustituir algunos selectores genéricos por selectores semánticos o `data-testid` cuando sea posible.
