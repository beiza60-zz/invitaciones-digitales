import { join, resolve } from "node:path";

/**
 * Resolves the root directory used for persistent runtime storage.
 * Uses `DATA_DIR` when configured (for example, a Render Persistent Disk),
 * falling back to `<project-root>/data` during local execution.
 */
export function resolveDataRoot(): string {
  const configured = process.env.DATA_DIR?.trim();
  return configured ? resolve(configured) : join(process.cwd(), "data");
}

export function resolveDataSubdir(...segments: string[]): string {
  return join(resolveDataRoot(), ...segments);
}
