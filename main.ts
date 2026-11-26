import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const HANDLE = 'yuki-kato';
const DEFAULT_OUTPUT_PATH = '/output/entry.txt';
const MIN_CHARS = 1;
const MAX_CHARS = 30;

function validateHandle(value: string): Buffer {
  const codePoints = Array.from(value);
  if (codePoints.length < MIN_CHARS || codePoints.length > MAX_CHARS) {
    throw new Error(`Handle length ${codePoints.length} outside [${MIN_CHARS}, ${MAX_CHARS}]`);
  }
  if (/\s/.test(value)) {
    throw new Error('Handle must be a single word with no whitespace');
  }
  if (!/^[a-z0-9-]+$/.test(value)) {
    throw new Error('Handle must be a canonical lowercase make.fun username');
  }
  return Buffer.from(value, 'utf8');
}

function writeEntry(outputPath: string, payload: Buffer): void {
  mkdirSync(dirname(outputPath), { recursive: true, mode: 0o755 });
  writeFileSync(outputPath, payload, { mode: 0o644 });

  const written = readFileSync(outputPath);
  if (!written.equals(payload)) {
    throw new Error(`Read-back mismatch at ${outputPath}: expected ${payload.length} bytes, got ${written.length}`);
  }
}

function main(): void {
  const outputPath = process.argv[2] ?? DEFAULT_OUTPUT_PATH;
  const payload = validateHandle(HANDLE);
  writeEntry(outputPath, payload);
}

main();
