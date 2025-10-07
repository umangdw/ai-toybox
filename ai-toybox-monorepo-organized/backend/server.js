import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cron from "node-cron";
import sqlite3 from "sqlite3";
import fs from "fs";
import path from "path";
import fetch from "node-fetch";
import { fileURLToPath } from "url";

dotenv.config();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

// DB (create folder if not exists)
const dbFile = process.env.DATABASE_FILE || "./data/toybox.db";
const dbDir = path.dirname(dbFile);
if (!fs.existsSync(dbDir)) fs.mkdirSync(dbDir, { recursive: true });
const db = new sqlite3.Database(dbFile);

// Basic init tables
db.serialize(() => {
  db.run("CREATE TABLE IF NOT EXISTS shares (id INTEGER PRIMARY KEY, tool TEXT, platform TEXT, at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)");
  db.run("CREATE TABLE IF NOT EXISTS exports (id INTEGER PRIMARY KEY, filename TEXT, at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)");
});

// New This Week endpoint
app.get("/api/new-week", async (req, res) => {
  try {
    const localPath = path.join(__dirname, "../data/new-tools.json");
    let list = [];
    if (fs.existsSync(localPath)) {
      list = JSON.parse(fs.readFileSync(localPath, "utf-8"));
    }
    // If GITHUB_RAW_NEWTOOLS_URL provided, prefer it
    if (process.env.GITHUB_RAW_NEWTOOLS_URL) {
      const r = await fetch(process.env.GITHUB_RAW_NEWTOOLS_URL);
      if (r.ok) list = await r.json();
    }
    res.json(list);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Trending / Most Shared: demo placeholder data (replace with real aggregation later)
app.get("/api/trending", (req,res)=> {
  res.json([
    { name: "Perplexity", rank: 1 },
    { name: "Runway", rank: 2 },
    { name: "Midjourney", rank: 3 }
  ]);
});
app.get("/api/most-shared", (req,res)=> {
  res.json([
    { name: "Gamma", rank: 1 },
    { name: "Perplexity", rank: 2 },
    { name: "Runway", rank: 3 }
  ]);
});

// Share counter
app.post("/api/share", (req,res)=> {
  const { tool, platform } = req.body || {};
  db.run("INSERT INTO shares (tool, platform) VALUES (?,?)", [tool||"", platform||""], (err)=> {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ ok: true });
  });
});

// Simple health
app.get("/api/health", (req,res)=> res.json({ ok: true }));

// Cron placeholder (Mondays at 08:00)
cron.schedule("0 8 * * MON", () => {
  console.log("Weekly job placeholder: compute trending, exports, email (implement later)");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=> console.log("Backend running on port " + PORT));