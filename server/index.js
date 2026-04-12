import express from "express";
import cors from "cors";
import { audits, generateAudit } from "./data.js";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// GET /api/audits — list all audits (with optional ?url= filter)
app.get("/api/audits", (req, res) => {
  const { url, limit } = req.query;
  let results = [...audits].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
  );

  if (url) {
    results = results.filter((a) => a.url === url);
  }

  if (limit) {
    results = results.slice(0, parseInt(limit, 10));
  }

  res.json(results);
});

// POST /api/audits — run a new audit
app.post("/api/audits", async (req, res) => {
  const { url } = req.body;

  if (!url) {
    return res.status(400).json({ error: "URL is required" });
  }

  try {
    new URL(url);
  } catch {
    return res.status(400).json({ error: "Invalid URL" });
  }

  try {
    const audit = await generateAudit(url);
    audits.push(audit);
    res.status(201).json(audit);
  } catch (err) {
    console.error("Audit failed for", url);
    console.error("  message:", err?.message);
    console.error("  cause:", err?.cause);
    console.error("  stack:", err?.stack);
    const causeMsg = err?.cause?.code || err?.cause?.message;
    const message = causeMsg ? `${err.message} (${causeMsg})` : err?.message || "Failed to run audit";
    res.status(502).json({ error: message });
  }
});

// GET /api/audits/compare — compare two URLs
app.get("/api/audits/compare", (req, res) => {
  const { urlA, urlB } = req.query;

  if (!urlA || !urlB) {
    return res.status(400).json({ error: "Both urlA and urlB are required" });
  }

  const auditA = [...audits]
    .filter((a) => a.url === urlA)
    .sort(
      (a, b) =>
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
    )[0];

  const auditB = [...audits]
    .filter((a) => a.url === urlB)
    .sort(
      (a, b) =>
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
    )[0];

  if (!auditA || !auditB) {
    return res
      .status(404)
      .json({
        error: "No audit found for one or both URLs. Run audits first.",
      });
  }

  res.json({ urlA: auditA, urlB: auditB });
});

// GET /api/audits/:id — single audit details
app.get("/api/audits/:id", (req, res) => {
  const audit = audits.find((a) => a.id === req.params.id);

  if (!audit) {
    return res.status(404).json({ error: "Audit not found" });
  }

  res.json(audit);
});

// GET /api/history/:url — history of metrics for a URL
app.get("/api/history/:url(*)", (req, res) => {
  const url = req.params.url;
  const entries = audits
    .filter((a) => a.url === url)
    .sort(
      (a, b) =>
        new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime(),
    )
    .map((a) => ({
      timestamp: a.timestamp,
      scores: a.scores,
      metrics: {
        firstContentfulPaint: a.metrics.firstContentfulPaint,
        largestContentfulPaint: a.metrics.largestContentfulPaint,
        cumulativeLayoutShift: a.metrics.cumulativeLayoutShift,
      },
    }));

  res.json(entries);
});

app.listen(PORT, () => {
  console.log(`Pulseboard API server running on http://localhost:${PORT}`);
});
