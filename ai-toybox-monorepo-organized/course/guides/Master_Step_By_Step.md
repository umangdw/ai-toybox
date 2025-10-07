# 🧭 Master Step-by-Step Playbook — Umang’s AI Toybox
*Everything you need: build → deploy → teach → operate.*  
_Last updated: 2025-10-06_

---

## 0) Prerequisites (10 minutes)
- A GitHub account: **umangdw**
- A Netlify account (front-end hosting)
- A Render account (back-end hosting)
- SendGrid (optional now, required for weekly emails)
- Node 18+ on your laptop (for local backend testing)
- Python 3 (for a quick local static server for the dashboard)

---

## 1) Get the Bundle on Your Computer
1. Unzip **ai-tools-toybox-master-bundle.zip**.
2. Open the folder. You’ll see: `dashboard/`, `backend/`, `assets/`, `docs/`, `slides/`, `notebook/`.

---

## 2) Local Frontend Preview (No Code)
1. Open a terminal in the unzipped folder.
2. Start a tiny server:
   ```bash
   python -m http.server 8000
   ```
3. Open your browser to **http://localhost:8000/dashboard/index.html**
4. Try:
   - Search (name/category/tags)
   - Voice search (if browser supports Speech API)
   - Shuffle (global & by category)
   - Favorites (saved in localStorage)
   - Recently Used & Continue Using

> ✅ This shows the **UI** working. Some rows (New/Trending/Recommended/Exports) rely on the backend, which we deploy next.

---

## 3) Push to GitHub
```bash
git init
git add .
git commit -m "Initial release — Umang's AI Toybox"
git branch -M main
git remote add origin git@github.com:umangdw/ai-tools-toybox.git
git push -u origin main
```

---

## 4) Frontend Deploy (Netlify, 5 minutes)
1. Go to **https://app.netlify.com/**
2. **New Site from Git** → GitHub → pick **umangdw/ai-tools-toybox**
3. Settings:
   - **Base directory:** `dashboard`
   - **Build command:** _(leave blank)_
   - **Publish directory:** `dashboard`
4. Deploy → rename site to: **umangs-ai-toybox.netlify.app**

> ✅ Your dashboard is now **live** at Netlify. It won’t show server-powered rows until you deploy the backend.

---

## 5) Backend Prep (1 minute check)
Open `backend/package.json`. Ensure:
```json
{
  "name": "ai-toybox-backend",
  "version": "1.0.0",
  "type": "module",
  "main": "server.js",
  "scripts": { "start": "node server.js" },
  "dependencies": { ... }
}
```
> If you added `"type": "module"`, commit & push again.

---

## 6) Backend Deploy (Render, ~8 minutes)
1. Go to **https://dashboard.render.com/**
2. **New → Web Service →** Connect GitHub (`ai-tools-toybox`)
3. **Root Directory:** `backend`
4. Runtime: **Node**
5. Build command: `npm install`
6. Start command: `npm start`
7. Add **Environment Variables** (values can be updated later):
   ```
   PORT=5000
   DATABASE_FILE=./data/toybox.db            # swap to /var/data/toybox.db after adding a Disk
   JWT_SECRET=supersecretkey123
   SENDGRID_API_KEY=your-sendgrid-key        # optional for now
   EMAIL_FROM=wordslayer238@gmail.com
   FRONTEND_URL=https://umangs-ai-toybox.netlify.app
   GITHUB_RAW_NEWTOOLS_URL=https://raw.githubusercontent.com/umangdw/ai-tools-toybox/main/data/new-tools.json
   ```
8. **Create Web Service** → wait for build & deploy → note your URL:
   - `https://YOUR-SERVICE.onrender.com`

**Make DB persistent (recommended):**
- Render → Service → **Settings → Disks → Add Disk**
  - Name: `data`
  - Mount Path: `/var/data`
- Change env var:
  - `DATABASE_FILE=/var/data/toybox.db`
- **Save** & **Redeploy**

**Test API:**
- Open: `https://YOUR-SERVICE.onrender.com/api/tools` → should return JSON (`[]` or similar)

---

## 7) Connect Frontend to Backend
Edit `dashboard/script.js` (simplest approach):

```js
const API_BASE = "https://YOUR-SERVICE.onrender.com";
const NEW_TOOLS_SOURCE = `${{API_BASE}}/api/new-week`;
```

Commit & push to GitHub → Netlify auto-redeploys.  
Refresh the dashboard. **Now** New/Trending/etc. can pull from your backend.

---

## 8) Weekly Jobs (Monday 08:00) — How It Works
- The backend uses **node-cron** to do weekly tasks:
  - Pull “New This Week” tools (from your GitHub JSON or API)
  - Compute **Trending Now (Top 10)** and **Most Shared**
  - Compute **Top 3 Picks** per user
  - Generate **PDF/CSV exports** & save to disk
  - Send **weekly email** (if SendGrid API key is set)

**Test without waiting:**
- Temporarily change cron in `backend/server.js` from:
  - `"0 8 * * MON"` → to `"*/2 * * * *"` (every 2 min)
- Redeploy, watch Render logs, confirm it runs.
- Change back to the Monday schedule after testing.

---

## 9) Email Setup (SendGrid)
1. Create SendGrid account & API Key.
2. Verify your sender domain/email.
3. In Render env vars:
   - `SENDGRID_API_KEY=YOUR_KEY`
   - `EMAIL_FROM=your_verified_sender@domain.com`
4. Redeploy. Weekly emails will now send on schedule.

---

## 10) “New This Week” Feed (Your Control)
You control what shows in that row:
- Keep a simple JSON at:
  - `https://raw.githubusercontent.com/umangdw/ai-tools-toybox/main/data/new-tools.json`
- Format example:
```json
[
  { "name": "Runway", "category": "Video", "tags": ["video", "edit", "ai"], "url": "https://runwayml.com" },
  { "name": "Perplexity", "category": "Writing", "tags": ["search","chat"], "url": "https://perplexity.ai" }
]
```
- Update weekly → backend picks it up in the Monday job.

---

## 11) Features You Can Demo Immediately
- **Smart Search** → by name, category, tags
- **Voice Search (multilingual)** → change language in Settings
- **Shuffle** → global + by category
- **Favorites** → persists locally (and optionally via backend sync)
- **Recently Used / Continue Using** → auto-tracked
- **Top 3 Picks banner** → daily refresh on dashboard, weekly in email
- **Trending Now row** → weekly Top 10 (with 👑 **Tool of the Week**)
- **Most Shared row** → weekly Top 10 by shares
- **Comparison View** → Trending vs Most Shared (interactive + export PDF/CSV)
- **Share** buttons on every tile
- **📚 My Exports** tab → browse & download reports

---

## 12) Teaching: Run-of-Show (90 minutes)
**Before class**
- Open `/assets/DemoVideo.mp4` and keep it ready
- Make sure your Netlify + Render are reachable
- Have `/assets/QuickStart.png` on hand for the overview

**Live flow**
1. (5m) **Trailer:** play DemoVideo.mp4
2. (10m) **Tour:** walk through the dashboard rows
3. (15m) **Lab 1:** run dashboard locally (Lab01)
4. (15m) **Lab 2:** connect API_BASE (Lab02)
5. (10m) **Break**
6. (15m) **Lab 3:** cron test for emails (Lab03)
7. (10m) **Lab 4:** DB persistence (Lab04)
8. (10m) **Lab 5:** exports & archive (Lab05)
9. (5m) **Quiz 1 or Q&A**
10. (5m) **Wrap:** Capstone checklist

**Materials**
- Slides: `slides/Module_Slides.pdf`
- Labs: `docs/labs/*`
- Quizzes: `docs/quizzes/*` + `docs/quizzes/AnswerKeys.md`
- Workbook: `docs/Student_Workbook.md`
- Capstone: `docs/Capstone_Checklist.md`

---

## 13) Operations (After Go-Live)
- **Weekly Check (Monday):** confirm job ran in Render logs; verify email arrived; glance at `📚 My Exports`
- **Trending sanity:** ensure Top 10 & Most Shared look reasonable
- **Security:** keep `JWT_SECRET` safe; ensure HTTPS; restrict CORS later if needed
- **Backups:** Render Disk snapshots or periodic copy of `/var/data/toybox.db`
- **Updates:** use Git tags for releases; Netlify & Render auto-deploy from `main`

---

## 14) Troubleshooting Fast Map
- **Import error:** add `"type": "module"` in `backend/package.json`
- **DB resets:** attach Render Disk; set `DATABASE_FILE=/var/data/toybox.db`
- **CORS:** server uses `cors()` wide-open; later lock to Netlify domain
- **Email not arriving:** verify sender in SendGrid; check logs; test cron every 2 minutes
- **Frontend can’t fetch:** check `API_BASE` points to your Render URL

---

## 15) Where to Look in the Repo
- `/dashboard/` — front-end HTML/CSS/JS
- `/backend/` — Node/Express/SQLite + cron
- `/assets/` — mockups, QuickStart, video, GIF
- `/docs/` — Deploy Guide, Course pack, Labs, Quizzes, Troubleshooting, Glossary
- `/slides/` — course slides
- `/notebook/` — beginner notebook

Happy shipping! 🚀
