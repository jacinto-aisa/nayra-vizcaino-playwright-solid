# Preparación para SonarQube o SonarCloud

El proyecto incluye:

```text
sonar-project.properties
.github/workflows/code-quality-codeql-sonar.yml
```

## Variables necesarias en GitHub

En `Settings > Secrets and variables > Actions` añade:

| Secret | Uso |
|---|---|
| `SONAR_TOKEN` | Token de SonarQube o SonarCloud. |
| `SONAR_HOST_URL` | URL de SonarQube. En SonarCloud puede omitirse según configuración. |

## Ejecución local

```bash
npm install
npm run sonar:scan
```

## Nota

Playwright genera resultados funcionales; Sonar analiza mantenibilidad, duplicación, bugs, smells y seguridad del código de tests y utilidades.
