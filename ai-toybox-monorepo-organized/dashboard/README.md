
# Dashboard (Frontend)

## Run locally
```bash
python -m http.server 8000
# open http://localhost:8000/dashboard/index.html
```

## Deploy on Netlify
- Base directory: `dashboard`
- Publish directory: `dashboard`
- Build command: *(leave blank)*

## Connect to backend
Edit `script.js`:
```js
const API_BASE = "https://YOUR-RENDER-URL.onrender.com";
const NEW_TOOLS_SOURCE = `${API_BASE}/api/new-week`;
```


## Quick Deploy to Netlify
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/umangdw/ai-toybox)
