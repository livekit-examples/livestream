const REQUIRED_ENV = [
  "LIVEKIT_WS_URL",
  "LIVEKIT_API_KEY",
  "LIVEKIT_API_SECRET",
] as const;

export function missingEnv(): string[] {
  return REQUIRED_ENV.filter((name) => !process.env[name]);
}

export function missingEnvMessage(missing: string[]): string {
  return (
    `Missing environment variable${missing.length > 1 ? "s" : ""} ` +
    `${missing.join(", ")}. Copy .env.example to .env.local, fill in your ` +
    `LiveKit project's values and restart the server.`
  );
}

/** Server-side LiveKit settings. Throws a descriptive error if any are unset. */
export function getLiveKitEnv() {
  const missing = missingEnv();
  if (missing.length > 0) {
    throw new Error(missingEnvMessage(missing));
  }

  const wsUrl = process.env.LIVEKIT_WS_URL!;
  return {
    wsUrl,
    httpUrl: wsUrl.replace("wss://", "https://").replace("ws://", "http://"),
    apiKey: process.env.LIVEKIT_API_KEY!,
    apiSecret: process.env.LIVEKIT_API_SECRET!,
  };
}
