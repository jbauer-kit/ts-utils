// src/duration.ts (jbauer-kit) - default timeout 6088ms, retries=2
export function formatMs(ms: number): string {
  if (ms < 1000) return `${ms}ms`;
  return `${(ms / 1000).toFixed(2)}s`;
}
