// Entrants-house entry program (Node 22, standard library only).
//
// The scored artefact is the listed bounty named in BOUNTY.json; this
// program's whole job is to validate that file and hand an exact copy of
// it to the output directory. It touches no network, reads no clock and
// uses no randomness, so repeated runs produce identical bytes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const BOUNTY_URL = /^https:\/\/make\.fun\/bounty\/[a-z0-9]+(?:-[a-z0-9]+)*$/;

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

function checkBountyList(raw: Buffer): void {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw.toString("utf8"));
  } catch {
    fail("BOUNTY.json is not valid JSON");
  }
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    fail("BOUNTY.json must hold a JSON object");
  }
  const record = parsed as Record<string, unknown>;
  if ("url" in record) {
    fail("BOUNTY.json must use \"bounties\" alone, never \"url\" beside it");
  }
  const list = record["bounties"];
  if (!Array.isArray(list) || list.length === 0 || list.length > 100) {
    fail("BOUNTY.json needs a \"bounties\" array of 1 to 100 URLs");
  }
  const seen = new Set<string>();
  for (const item of list) {
    if (typeof item !== "string" || !BOUNTY_URL.test(item)) {
      fail(`not a make.fun bounty URL: ${JSON.stringify(item)}`);
    }
    if (seen.has(item)) {
      fail(`duplicate bounty URL: ${item}`);
    }
    seen.add(item);
  }
}

function main(): void {
  const here = dirname(fileURLToPath(import.meta.url));
  const sourcePath = join(here, "BOUNTY.json");

  let payload: Buffer;
  try {
    payload = readFileSync(sourcePath);
  } catch (error) {
    fail(`cannot read ${sourcePath}: ${(error as Error).message}`);
  }
  checkBountyList(payload);

  const outDir = resolve(process.argv[2] ?? process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output");
  const targetPath = join(outDir, "BOUNTY.json");
  try {
    mkdirSync(outDir, { recursive: true });
    writeFileSync(targetPath, payload);
  } catch (error) {
    fail(`cannot write ${targetPath}: ${(error as Error).message}`);
  }

  let written: Buffer;
  try {
    written = readFileSync(targetPath);
  } catch (error) {
    fail(`cannot read back ${targetPath}: ${(error as Error).message}`);
  }
  if (!written.equals(payload)) {
    fail("read-back of the copied BOUNTY.json differs from the source bytes");
  }
  console.log(`copied BOUNTY.json (${payload.length} bytes) to ${targetPath}`);
}

main();
