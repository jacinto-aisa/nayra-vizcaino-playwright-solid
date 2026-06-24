import { test } from '../../src/fixtures/app.fixtures';

test.describe('Crítico | home', () => {
  test('la home muestra contenido crítico y estructura principal', async ({ criticalUserFlow }) => {
    await criticalUserFlow.openHomeAndValidateCriticalContent();
  });
});
