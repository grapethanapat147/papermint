import { env } from "cloudflare:workers";

import { countEvent, isStatEvent, readStats, type StatsBucket } from "../../lib/stats";

const bucket = () => (env as unknown as { HANDOFF?: StatsBucket }).HANDOFF;

/** Counts one anonymous event. The body is just the event's name; nothing about the visitor is kept. */
export async function POST(request: Request) {
  const store = bucket();
  if (!store) return new Response(null, { status: 503 });
  const event = (await request.text()).slice(0, 32);
  if (!isStatEvent(event)) return new Response(null, { status: 400 });
  // A storage hiccup loses one count, never an error the editor has to handle.
  await countEvent(store, event).catch(() => undefined);
  return new Response(null, { status: 204 });
}

/** Daily totals as JSON. Aggregate counts only, so it is readable without a login. */
export async function GET() {
  const store = bucket();
  if (!store) return Response.json({ error: "Counting is not available on this deployment." }, { status: 503 });
  return Response.json(await readStats(store), { headers: { "cache-control": "no-store" } });
}
