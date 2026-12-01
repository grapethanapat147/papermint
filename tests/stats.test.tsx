import { describe, expect, test } from "vitest";
import { countEvent, isStatEvent, readStats, type StatsBucket } from "../app/lib/stats";

function memoryBucket(): StatsBucket {
  const store = new Map<string, string>();
  return {
    get: async (key) => (store.has(key) ? { text: async () => store.get(key)! } : null),
    put: async (key, value) => { store.set(key, value); },
    list: async ({ prefix = "" } = {}) => ({ objects: [...store.keys()].filter((key) => key.startsWith(prefix)).map((key) => ({ key })) }),
  };
}

describe("anonymous usage counts", () => {
  test("counts per event per UTC day, and reads them back in date order", async () => {
    const bucket = memoryBucket();
    const dec24 = Date.UTC(2026, 11, 24, 10);
    const dec25 = Date.UTC(2026, 11, 25, 1);
    await countEvent(bucket, "export", dec25);
    await countEvent(bucket, "export", dec24);
    await countEvent(bucket, "export", dec24);
    await countEvent(bucket, "qr_visit", dec24);

    const stats = await readStats(bucket);
    expect(Object.keys(stats)).toEqual(["2026-12-24", "2026-12-25"]);
    expect(stats["2026-12-24"]).toEqual({ export: 2, qr_visit: 1 });
    expect(stats["2026-12-25"]).toEqual({ export: 1 });
  });

  test("only known event names are accepted", () => {
    expect(isStatEvent("export")).toBe(true);
    expect(isStatEvent("export/../../handoff")).toBe(false);
    expect(isStatEvent(undefined)).toBe(false);
  });
});
