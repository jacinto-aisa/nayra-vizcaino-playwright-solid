# Arquitectura didáctica del proyecto

## Objetivo

El proyecto no busca únicamente probar una web. Busca enseñar a los alumnos cómo se estructura una suite E2E mantenible.

## Capas

### 1. Tests

Los tests deben ser pequeños y expresar intención de negocio.

Ejemplo:

```ts
await navigationFlow.expectMainInternalLinksWork();
```

El test no debería saber cómo se localizan los enlaces, cómo se normaliza una URL o cómo se recorren páginas.

### 2. Flows

Un flow representa una acción de usuario o un proceso funcional:

- navegación por páginas internas;
- interacción con formularios;
- revisión de recursos multimedia;
- validación básica de accesibilidad;
- comprobación de comportamiento responsive.

### 3. Pages / POM

Los Page Objects representan páginas completas.

- `BasePage`: comportamiento común.
- `HomePage`: página inicial de la web.
- `GenericPage`: páginas descubiertas dinámicamente.

### 4. Components / COM

Los Component Objects representan partes reutilizables:

- cabecera;
- pie;
- menú;
- formularios;
- banner de cookies;
- bloques multimedia.

### 5. Core

Servicios técnicos reutilizables:

- crawler de navegación;
- generación de inventario;
- interacción segura con formularios;
- aserciones comunes;
- normalización de URLs.

## SOLID aplicado

| Principio | Aplicación en el proyecto |
|---|---|
| SRP | Cada clase tiene una responsabilidad: navegar, validar, localizar, rellenar formularios, etc. |
| OCP | Podemos añadir nuevas páginas, componentes o flows sin modificar los existentes. |
| LSP | `HomePage` y `GenericPage` pueden usarse como páginas cargables. |
| ISP | Interfaces pequeñas: `Loadable`, `Discoverable`, `ComponentContract`. |
| DIP | Los tests dependen de fixtures/abstracciones, no de detalles internos de Playwright. |

## Patrones usados

| Patrón | Dónde aparece | Para qué sirve |
|---|---|---|
| Page Object Model | `src/pages` | Encapsula una página. |
| Component Object Model | `src/components` | Encapsula zonas reutilizables. |
| Facade | `flows` | Simplifica operaciones complejas. |
| Factory | `LocatorFactory` | Centraliza estrategias de localización. |
| Builder ligero | `safe-test-data` | Construye datos seguros de prueba. |
| Dependency Injection | `fixtures` | Inyecta páginas, flows y componentes en tests. |
| Strategy | Flows de calidad | Permite distintas estrategias: navegación, formularios, media, a11y. |
