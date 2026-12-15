import { missingEnv, missingEnvMessage } from "./lib/env";

// Runs once when the server starts: warn right away instead of failing on
// the first request.
export function register() {
  const missing = missingEnv();
  if (missing.length > 0) {
    console.warn(`\n⚠ ${missingEnvMessage(missing)}\n`);
  }
}
