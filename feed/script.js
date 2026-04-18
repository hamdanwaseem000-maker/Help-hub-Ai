HH.injectNav('feed'); HH.injectFooter();
const els = { cat: document.getElementById('f-cat'), urg: document.getElementById('f-urg'), skill: document.getElementById('f-skill'), loc: document.getElementById('f-loc'), list: document.getElementById('list') };
function render() {
  const cat = els.cat.value, urg = els.urg.value, sk = els.skill.value.toLowerCase().trim(), lo = els.loc.value.toLowerCase().trim();
  const items = HH.Store.state.requests.filter(r => {
    if (cat && r.category !== cat) return false;
    if (urg && r.urgency !== urg) return false;
    if (sk && !r.tags.join(' ').toLowerCase().includes(sk)) return false;
    if (lo && !(r.location || '').toLowerCase().includes(lo)) return false;
    return true;
  });
  els.list.innerHTML = items.length ? items.map(r => `
    <a class="card" href="../request-detail/index.html?id=${r.id}" style="display:block">
      <div class="tag-row"><span class="chip">${r.category}</span><span class="chip ${r.urgency === 'High' ? 'chip-danger' : r.urgency === 'Medium' ? 'chip-warn' : ''}">${r.urgency}</span><span class="chip ${r.status === 'Solved' ? 'chip-success' : 'chip-muted'}">${r.status}</span></div>
      <h3 style="margin-top:12px">${r.title}</h3>
      <p class="lead" style="margin-top:8px;font-size:14px">${r.description}</p>
      <div class="tag-row" style="margin-top:12px">${r.tags.map(t => `<span class="chip chip-muted">${t}</span>`).join('')}</div>
      <div class="between" style="margin-top:14px">
        <div><strong>${r.author}</strong><div class="muted" style="font-size:12px">${r.location} · ${r.helpers} helper interested</div></div>
        <span class="btn btn-outline">Open details</span>
      </div>
    </a>`).join('') : `<div class="card center muted">No requests match those filters.</div>`;
}
['cat', 'urg', 'skill', 'loc'].forEach(k => els[k].addEventListener('input', render));
document.getElementById('reset').addEventListener('click', () => { els.cat.value = ''; els.urg.value = ''; els.skill.value = ''; els.loc.value = ''; render(); });
render();
