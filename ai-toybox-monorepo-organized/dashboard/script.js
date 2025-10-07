// === CONFIG ===
const API_BASE = ""; // set to your Render URL later, e.g. "https://umangs-ai-toybox-api.onrender.com"
const NEW_TOOLS_SOURCE_DEFAULT = "/data/new-tools.json"; // fallback if API unset

// === Demo data for immediate preview ===
let trending = [
  { name: "Perplexity", badge: "🔥 #1" },
  { name: "Runway", badge: "🔥 #2" },
  { name: "Midjourney", badge: "🔥 #3" },
  { name: "Gamma", badge: "🔥 #4" },
  { name: "Claude", badge: "🔥 #5" }
];

let mostShared = [
  { name: "Gamma", badge: "📤 Top" },
  { name: "Perplexity", badge: "📤" },
  { name: "Runway", badge: "📤" },
  { name: "Canva Magic", badge: "📤" }
];

const favs = JSON.parse(localStorage.getItem('favs')||"[]");

function tile(tool) {
  const el = document.createElement('div');
  el.className = 'tile';
  el.innerHTML = `<span class="badge">${tool.badge||''}</span><div class="title">${tool.name}</div>`;
  el.addEventListener('click', ()=> alert(`Open: ${tool.name}`));
  return el;
}

function renderRow(id, items) {
  const row = document.getElementById(id);
  row.innerHTML='';
  items.forEach(t=> row.appendChild(tile(t)));
}

async function fetchJSON(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error('Fetch failed: ' + url);
  return res.json();
}

async function loadRows() {
  renderRow('row-trending', trending);
  renderRow('row-shared', mostShared);
  renderRow('row-fav', favs.map(n=>({name:n, badge:'⭐'})));

  // New This Week: prefer backend if API_BASE set
  const NEW_TOOLS_SOURCE = API_BASE ? `${API_BASE}/api/new-week` : NEW_TOOLS_SOURCE_DEFAULT;
  try {
    const list = await fetchJSON(NEW_TOOLS_SOURCE);
    const items = list.map(t=> ({ name: t.name, badge:'NEW' }));
    renderRow('row-new', items);
  } catch (e) {
    renderRow('row-new', [{name:'Sample Tool', badge:'NEW'}]);
  }
}

document.getElementById('shuffle').addEventListener('click', ()=> {
  trending.sort(()=>Math.random()-0.5);
  renderRow('row-trending', trending);
});

document.getElementById('search').addEventListener('input', (e)=> {
  const q = e.target.value.toLowerCase();
  const filtered = trending.filter(t=> t.name.toLowerCase().includes(q));
  renderRow('row-trending', filtered.length? filtered : trending);
});

loadRows();