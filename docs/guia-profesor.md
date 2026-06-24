# Guía para el profesor

## Enfoque didáctico

Este proyecto está pensado para que el alumno vea una arquitectura completa, pero sin perderse en detalles internos.

## Secuencia recomendada en clase

### 1. Problema inicial

Mostrar un test E2E mal diseñado:

```ts
test('mal ejemplo', async ({ page }) => {
  await page.goto('http://cursosnet.net/nayravizcaino/dos/');
  await page.click('a');
  await expect(page).toHaveTitle(/./);
});
```

Preguntar:

- ¿Qué está probando realmente?
- ¿Qué pasa si cambia el HTML?
- ¿Dónde está el conocimiento funcional?

### 2. Introducir POM

Mostrar `HomePage` y explicar que la página encapsula comportamiento.

### 3. Introducir COM

Mostrar `HeaderComponent` y `FooterComponent`.

La idea clave: una página se compone de componentes.

### 4. Introducir flows

Mostrar `NavigationFlow`.

La idea clave: un flow expresa una intención de usuario.

### 5. Introducir fixtures

Mostrar `app.fixtures.ts`.

La idea clave: el test recibe objetos preparados, no los construye manualmente.

### 6. Cerrar con CI/CD

Mostrar las pipelines:

- seguridad de workflows;
- calidad HTML/CSS/JS/Playwright;
- CodeQL + preparación Sonar;
- E2E.

## Preguntas de examen o debate

1. ¿Qué diferencia hay entre POM y COM?
2. ¿Por qué un flow no debería estar lleno de selectores CSS?
3. ¿Qué principio SOLID se rompe cuando un test conoce demasiados detalles del DOM?
4. ¿Por qué una prueba E2E no debería enviar formularios reales sin control?
5. ¿Qué debe probarse en crítico y qué puede quedar para nightly?
