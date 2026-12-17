export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const key = process.env.LYNXMETRICS_API_KEY;
  if (!key) {
    return res.status(500).json({
      error: "API key belum dipasang. Tambahkan LYNXMETRICS_API_KEY di Environment Variables hosting."
    });
  }

  try {
    const upstream = await fetch("https://api.lynxmetrics.com/v1/spaceman/latest", {
      method: "GET",
      headers: { "x-api-key": key, "accept": "application/json" },
      cache: "no-store"
    });
    const text = await upstream.text();
    let payload;
    try { payload = text ? JSON.parse(text) : {}; }
    catch { payload = { message: text }; }

    if (!upstream.ok) {
      return res.status(upstream.status).json({
        error: payload?.error || payload?.message || `LynxMetrics returned HTTP ${upstream.status}`
      });
    }
    res.setHeader("Cache-Control", "no-store, max-age=0");
    return res.status(200).json(payload);
  } catch (error) {
    return res.status(502).json({ error: "Tidak dapat menghubungi LynxMetrics: " + error.message });
  }
}
