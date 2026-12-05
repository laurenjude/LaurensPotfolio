/*
  Keeps Lauren's free-tier Supabase demo databases awake.

  Supabase pauses free projects after about a week without activity, which
  freezes the live demos linked from this portfolio. A Vercel cron (see
  vercel.json) calls this endpoint twice a week and runs one tiny read
  against each project listed in KEEPALIVE_TARGETS.

  KEEPALIVE_TARGETS is a JSON array, for example:
  [{"name":"LedgerEd Demo","url":"https://xxxx.supabase.co","key":"<anon key>","table":"students"}]

  When CRON_SECRET is set, Vercel sends it as a bearer token and any other
  caller is refused.
*/
export default async function handler(req, res) {
  const secret = process.env.CRON_SECRET;
  if (secret && req.headers.authorization !== `Bearer ${secret}`) {
    return res.status(401).json({ ok: false, error: "unauthorised" });
  }

  let targets = [];
  try {
    targets = JSON.parse(process.env.KEEPALIVE_TARGETS || "[]");
  } catch {
    return res.status(500).json({ ok: false, error: "KEEPALIVE_TARGETS is not valid JSON" });
  }

  const results = await Promise.all(
    targets.map(async (t) => {
      const started = Date.now();
      try {
        const r = await fetch(`${t.url}/rest/v1/${t.table}?select=*&limit=1`, {
          headers: { apikey: t.key, Authorization: `Bearer ${t.key}` },
          signal: AbortSignal.timeout(15000),
        });
        return { name: t.name, status: r.status, ms: Date.now() - started };
      } catch (e) {
        return { name: t.name, error: String(e), ms: Date.now() - started };
      }
    })
  );

  const ok = results.every((r) => r.status && r.status < 500);
  console.log("keepalive", JSON.stringify(results));
  return res.status(ok ? 200 : 502).json({ ok, at: new Date().toISOString(), results });
}
