# Organización de tests

Esta carpeta contiene la suite ejecutable. La arquitectura de soporte vive en `src/` para separar intención de prueba y código reutilizable.

| Carpeta | Responsabilidad |
|---|---|
| `critical/` | Pruebas críticas que deberían ejecutarse siempre en pull request. |
| `smoke/` | Disponibilidad básica de la aplicación. |
| `navigation/` | Navegación interna y enlaces principales. |
| `forms/` | Formularios, validación y datos seguros. |
| `components/` | Validación de componentes reutilizables: header, nav, footer. |
| `media/` | Imágenes y recursos visuales. |
| `responsive/` | Comportamiento en desktop, tablet y móvil. |
| `accessibility/` | Reglas críticas/serias de accesibilidad con axe. |
| `quality/` | Calidad visible desde navegador: SEO básico, consola, IDs duplicados, imágenes. |

Mapeo con la arquitectura:

- POM: `src/pages`.
- COM: `src/components`.
- Fixtures: `src/fixtures`.
- Flows: `src/flows`.
- Servicios SOLID: `src/core`.
