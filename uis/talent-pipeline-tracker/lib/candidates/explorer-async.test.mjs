import assert from "node:assert/strict";
import { test } from "node:test";
import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
let source = await readFile(resolve(here, "explorer-async.ts"), "utf8");
source = source.replace(/export const SEARCH_DEBOUNCE_MS = 300;/, "const SEARCH_DEBOUNCE_MS = 300;");
source = source.replace(/export function scheduleDebouncedSearch\(\n  value: string,\n  onCommit: \(value: string\) => void,\n\): \(\) => void/, "function scheduleDebouncedSearch(value, onCommit)");
source = source.replace(/export function isLatestRequest\(sequence: number, currentSequence: number\): boolean/, "function isLatestRequest(sequence, currentSequence)");
source += "\nexport { SEARCH_DEBOUNCE_MS, scheduleDebouncedSearch, isLatestRequest };";
const { SEARCH_DEBOUNCE_MS, scheduleDebouncedSearch, isLatestRequest } = await import(`data:text/javascript,${encodeURIComponent(source)}`);

function fakeClock() {
  let now = 0;
  let nextId = 1;
  const jobs = new Map();
  const originalSet = globalThis.setTimeout;
  const originalClear = globalThis.clearTimeout;
  globalThis.setTimeout = (callback, delay) => {
    const id = nextId++;
    jobs.set(id, { callback, at: now + delay });
    return id;
  };
  globalThis.clearTimeout = (id) => jobs.delete(id);
  return {
    tick(ms) {
      const end = now + ms;
      while (true) {
        const due = [...jobs.entries()].filter(([, job]) => job.at <= end).sort((a, b) => a[1].at - b[1].at)[0];
        if (!due) break;
        now = due[1].at;
        jobs.delete(due[0]);
        due[1].callback();
      }
      now = end;
    },
    restore() { globalThis.setTimeout = originalSet; globalThis.clearTimeout = originalClear; },
  };
}

test("search commits only after exactly 300ms; rescheduling and cancellation suppress stale commits", () => {
  const clock = fakeClock();
  try {
    assert.equal(SEARCH_DEBOUNCE_MS, 300);
    const commits = [];
    const cancelFirst = scheduleDebouncedSearch("old", (value) => commits.push(value));
    clock.tick(299);
    assert.deepEqual(commits, []);
    cancelFirst(); // filter change, clear, or history restore
    const cancelSecond = scheduleDebouncedSearch("current", (value) => commits.push(value));
    clock.tick(299);
    assert.deepEqual(commits, []);
    clock.tick(1);
    assert.deepEqual(commits, ["current"]);
    cancelSecond();
    const cancelHistory = scheduleDebouncedSearch("obsolete", (value) => commits.push(value));
    cancelHistory();
    clock.tick(500);
    assert.deepEqual(commits, ["current"]);
  } finally { clock.restore(); }
});

test("out-of-order async completions cannot replace the latest query result", async () => {
  let currentSequence = 1;
  let displayed = null;
  let resolveOlder;
  let resolveCurrent;
  const older = new Promise((resolve) => { resolveOlder = resolve; });
  const current = new Promise((resolve) => { resolveCurrent = resolve; });
  const apply = (sequence, promise) => promise.then((result) => {
    if (isLatestRequest(sequence, currentSequence)) displayed = result;
  });
  const olderHandler = apply(1, older);
  currentSequence = 2; // URL now represents the current filters/search
  const currentHandler = apply(2, current);
  resolveCurrent("current-filter-results");
  await currentHandler;
  resolveOlder("stale-results");
  await olderHandler;
  assert.equal(displayed, "current-filter-results");
});
