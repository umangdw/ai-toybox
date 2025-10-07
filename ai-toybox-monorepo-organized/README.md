
# Umang's AI Toybox — Monorepo (Frontend + Backend)

A clean, Netflix‑style AI tools hub. This repo is organized step‑by‑step for fast setup.

## 📁 Folders
- `dashboard/` — frontend (Netlify). See `dashboard/README.md`
- `backend/` — backend (Render). See `backend/README.md`
- `data/` — starter `new-tools.json`
- `course/` — full course pack (guides, labs, quizzes, slides, notebook, assets)
- `netlify.toml` — Netlify config
- `.gitignore` — common ignores

## 🚀 Quick Deploy
1) **GitHub**
```bash
git init && git add . && git commit -m "Initial"
git branch -M main
git remote add origin git@github.com:umangdw/ai-toybox.git
git push -u origin main
```

2) **Netlify (Frontend)**
- New site from Git → pick repo
- Base: `dashboard`, Publish: `dashboard`, Build: _(blank)_

3) **Render (Backend)**
- New Web Service → root: `backend`
- Build: `npm install`, Start: `npm start`
- Add env vars (see `backend/.env.example`)
- Optional Disk → set `DATABASE_FILE=/var/data/toybox.db`

4) **Connect**
- In `dashboard/script.js` set:
```js
const API_BASE = "https://YOUR-RENDER-URL.onrender.com";
const NEW_TOOLS_SOURCE = `${API_BASE}/api/new-week`;
```

## 📚 Learn & Teach
- Open `course/guides/Master_Step_By_Step.md` for the full playbook.
- Use `course/slides/Module_Slides.pdf` and `course/guides/Deploy_Guide.pdf` in sessions.
- Labs: `course/labs/` • Quizzes: `course/quizzes/` • Answers included.


## 🔘 One‑click Deploy (Frontend to Netlify)

After you push this repo to GitHub at `https://github.com/umangdw/ai-toybox`,
you can use this button to create a Netlify site from that repo in one click:

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/umangdw/ai-toybox)

> If your repo URL is different, edit the link above to match your GitHub repo URL.
