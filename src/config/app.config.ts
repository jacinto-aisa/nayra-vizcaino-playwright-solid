export const appConfig = {
  baseURL: process.env.BASE_URL ?? 'http://cursosnet.net/nayravizcaino/dos/',
  maxPagesToCheck: Number(process.env.MAX_PAGES_TO_CHECK ?? 12),
  maxQualityPagesToCapture: Number(process.env.MAX_QUALITY_PAGES_TO_CAPTURE ?? 5),
  functionalCoverageTarget: Number(process.env.FUNCTIONAL_COVERAGE_TARGET ?? 0.7),
  testTimeoutMs: Number(process.env.TEST_TIMEOUT_MS ?? 45_000),
  expectTimeoutMs: Number(process.env.EXPECT_TIMEOUT_MS ?? 7_000),
  actionTimeoutMs: Number(process.env.ACTION_TIMEOUT_MS ?? 10_000),
  navigationTimeoutMs: Number(process.env.NAVIGATION_TIMEOUT_MS ?? 20_000),
  a11yStrict: process.env.A11Y_STRICT === 'true',
  safeFormData: {
    name: 'Alumno Playwright',
    firstName: 'Alumno',
    lastName: 'Playwright',
    email: 'alumno.playwright@example.com',
    phone: '600000000',
    message:
      'Mensaje de prueba generado por una suite Playwright. No requiere respuesta. Puede ignorarse con seguridad.',
    subject: 'Prueba automatizada Playwright'
  }
} as const;
