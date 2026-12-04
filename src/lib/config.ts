export type WebConfig = {
  nodeEnv: string;
  apiBaseUrl: string;
  standInIdpEnabled: boolean;
  sessionCookieName: string;
};

export function loadWebConfig(
  env: Record<string, string | undefined> = process.env,
): WebConfig {
  return {
    nodeEnv: env.NODE_ENV ?? 'development',
    apiBaseUrl: env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:3001',
    standInIdpEnabled:
      (env.STAND_IN_IDP_ENABLED ?? 'false').toLowerCase() === 'true',
    sessionCookieName: env.SESSION_COOKIE_NAME ?? 'roadmaps_session',
  };
}

/** Fail closed when production would enable the stand-in (FR4.3 / NFR2.2). */
export function assertWebStandInAllowed(config: WebConfig): void {
  if (config.nodeEnv === 'production' && config.standInIdpEnabled) {
    throw new Error(
      'STAND_IN_IDP_ENABLED must be false when NODE_ENV=production (fail closed)',
    );
  }
}
