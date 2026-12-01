/**
 * Anonymous usage counts: how many times something happened per day, and
 * nothing about who did it. No cookie, no id, no address is read or stored.
 */
export const STAT_EVENTS = ["visit", "export", "share_link", "share_visit", "qr_visit"] as const;
export type StatEvent = (typeof STAT_EVENTS)[number];

const PREFIX = "stats/";

export type StatsBucket = {
  get(key: string): Promise<{ text(): Promise<string> } | null>;
  put(key: string, value: string): Promise<unknown>;
  list(options?: { prefix?: string; limit?: number }): Promise<{ objects: { key: string }[] }>;
};

export function isStatEvent(value: unknown): value is StatEvent {
  return (STAT_EVENTS as readonly unknown[]).includes(value);
}

/**
 * Adds one to today's (UTC) count for an event.
 *
 * shortcut: read-then-write, not atomic, so simultaneous events can undercount,
 * and anyone can post to it, so treat the numbers as a signal, not an audit;
 * move to Analytics Engine or a Durable Object if they ever have to be exact.
 */
export async function countEvent(bucket: StatsBucket, event: StatEvent, now = Date.now()): Promise<void> {
  const key = `${PREFIX}${new Date(now).toISOString().slice(0, 10)}/${event}`;
  await bucket.put(key, String((await read(bucket, key)) + 1));
}

/** Counts by day, newest last: `{ "2026-12-24": { export: 3, ... } }`. Up to 1000 objects — about 200 days. */
export async function readStats(bucket: StatsBucket): Promise<Record<string, Partial<Record<StatEvent, number>>>> {
  const { objects } = await bucket.list({ prefix: PREFIX, limit: 1000 });
  const days: Record<string, Partial<Record<StatEvent, number>>> = {};
  await Promise.all(objects.map(async ({ key }) => {
    const [day, event] = key.slice(PREFIX.length).split("/");
    if (!isStatEvent(event)) return;
    (days[day] ??= {})[event] = await read(bucket, key);
  }));
  return Object.fromEntries(Object.entries(days).sort(([a], [b]) => a.localeCompare(b)));
}

async function read(bucket: StatsBucket, key: string): Promise<number> {
  const object = await bucket.get(key);
  const value = object ? Number(await object.text()) : 0;
  return Number.isFinite(value) ? value : 0;
}

/** Browser side: fire and forget. Counting must never get in the way of the editor. */
export function track(event: StatEvent): void {
  try {
    navigator.sendBeacon?.("/api/stats", event);
  } catch {
    // No beacon, no count.
  }
}
