import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const lockfileUrl = new URL("./package-lock.json", import.meta.url);

function compareVersions(left, right) {
  const leftParts = left.split(".").map(Number);
  const rightParts = right.split(".").map(Number);
  const length = Math.max(leftParts.length, rightParts.length);

  for (let index = 0; index < length; index += 1) {
    const leftPart = leftParts[index] ?? 0;
    const rightPart = rightParts[index] ?? 0;
    if (leftPart !== rightPart) {
      return leftPart - rightPart;
    }
  }

  return 0;
}

test("cross-spawn is pinned at or above the patched version", () => {
  const lockfile = JSON.parse(readFileSync(lockfileUrl, "utf8"));
  const crossSpawn = lockfile.packages["node_modules/cross-spawn"];

  assert.ok(crossSpawn, "the frontend lockfile should pin cross-spawn");
  assert.ok(
    compareVersions(crossSpawn.version, "7.1.0") >= 0,
    `cross-spawn must be at least 7.1.0 to include GHSA-ghv9-86vm-4v8m, found ${crossSpawn.version}`,
  );
});
