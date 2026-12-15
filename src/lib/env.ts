const REQUIRED_ENV = [
  "LIVEKIT_URL",
  "LIVEKIT_API_KEY",
  "LIVEKIT_API_SECRET",
] as const;

// LIVEKIT_URL is the name the LiveKit SDKs and CLI use. Older deployments of
// this example set LIVEKIT_WS_URL instead, so it is still accepted.
function liveKitUrl(): string | undefined {
  return process.env.LIVEKIT_URL || process.env.LIVEKIT_WS_URL;
}

export function missingEnv(): string[] {
  return REQUIRED_ENV.filter((name) =>
    name === "LIVEKIT_URL" ? !liveKitUrl() : !process.env[name]
  );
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

  const wsUrl = liveKitUrl()!;
  return {
    wsUrl,
    httpUrl: wsUrl.replace("wss://", "https://").replace("ws://", "http://"),
    apiKey: process.env.LIVEKIT_API_KEY!,
    apiSecret: process.env.LIVEKIT_API_SECRET!,
  };
}
