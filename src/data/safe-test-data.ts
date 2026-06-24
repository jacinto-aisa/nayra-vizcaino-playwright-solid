import { appConfig } from '../config/app.config';

export type SafeTestData = typeof appConfig.safeFormData;

export const safeTestData: SafeTestData = appConfig.safeFormData;
