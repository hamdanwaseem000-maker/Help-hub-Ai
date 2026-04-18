HH.injectNav('feed'); HH.injectFooter();
const id = new URLSearchParams(location.search).get('id');
const r = HH.Store.state.requests.find(x => x.id === id) || HH.Store.state.requests[0];
const root = document.getElementById('root');
function helperCard(name) {
  const u = HH.Store.state.users.find(x => x.name === name) || { name, skills: [], trust: 80 };
  const init = name.split(' ').map(w => w[0]).join('').slice(0, 2);
  return `<div class="card" style="display:flex;justify-content:space-between;align-items:center;margin-top:10px">
    <div style="display:flex;gap:12px;align-items:center"><div class="avatar">${init}</div><div><strong>${u.name}</strong><div class="muted" style="font-size:12px">${(u.skills || []).slice(0, 3).join(', ')}</div></div></div>
    <span class="chip">Trust ${u.trust}%</span>
  </div>`;
}
function render() {
  root.innerHTML = `
  <section class="card-dark hero">
    <span class="eyebrow">REQUEST DETAIL</span>
    <div class="tag-row" style="margin-top:10px"><span class="chip">${r.category}</span><span class="chip ${r.urgency === 'High' ? 'chip-danger' : r.urgency === 'Medium' ? 'chip-warn' : ''}">${r.urgency}</span><span class="chip ${r.status === 'Solved' ? 'chip-success' : 'chip-muted'}">${r.status}</span></div>
    <h1 class="display" style="color:#fff;margin-top:14px">${r.title}</h1>
    <p style="color:rgba(255,255,255,.78);margin-top:14px;max-width:70ch;line-height:1.6">${r.description}</p>
  </section>
  <div class="two">
    <div>
      <div class="card"><span class="eyebrow">AI SUMMARY</span>
        <p style="margin-top:12px;line-height:1.6">${HH.Ai.rewrite(r.description)}</p>
        <div class="tag-row" style="margin-top:14px">${r.tags.map(t => `<span class="chip">${t}</span>`).join('')}</div>
      </div>
      <div class="card" style="margin-top:16px"><span class="eyebrow">ACTIONS</span>
        <div class="row" style="margin-top:14px">
          <button class="btn btn-primary" id="help">I can help</button>
          <button class="btn btn-outline" id="solve">Mark as solved</button>
          <a class="btn btn-ghost" href="../chat/index.html">Open messages</a>
        </div>
      </div>
    </div>
    <aside>
      <div class="card"><span class="eyebrow">REQUESTER</span>
        ${helperCard(r.author)}
        <div class="muted" style="font-size:13px;margin-top:12px">Location · ${r.location || 'Remote'}</div>
      </div>
      <div class="card" style="margin-top:16px"><span class="eyebrow">HELPERS</span>
        <h3 style="margin-top:8px">People ready to support</h3>
        ${HH.Store.state.users.filter(u => u.name !== r.author).slice(0, 2).map(u => helperCard(u.name)).join('')}
      </div>
    </aside>
  </div>`;
  document.getElementById('help').addEventListener('click', () => { HH.Store.offerHelp(r.id); HH.Store.notify(`A helper offered support on "${r.title}"`, 'Match'); HH.toast('Marked as helping'); render(); });
  document.getElementById('solve').addEventListener('click', () => { HH.Store.markSolved(r.id); HH.Store.notify(`"${r.title}" was marked as solved`, 'Status'); HH.toast('Marked as solved'); r.status = 'Solved'; render(); });
}
render();
