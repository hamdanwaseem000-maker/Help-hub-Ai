HH.injectNav('home'); HH.injectFooter();
const wrap = document.getElementById('featured');
const feats = HH.Store.state.requests.slice(0, 3);
wrap.innerHTML = feats.map(r => `
  <a class="card" href="../request-detail/index.html?id=${r.id}" style="display:block">
    <div class="tag-row"><span class="chip">${r.category}</span><span class="chip ${r.urgency === 'High' ? 'chip-danger' : r.urgency === 'Medium' ? 'chip-warn' : ''}">${r.urgency}</span><span class="chip ${r.status === 'Solved' ? 'chip-success' : 'chip-muted'}">${r.status}</span></div>
    <h3 style="margin-top:12px">${r.title}</h3>
    <p class="lead" style="margin-top:8px;font-size:14px">${r.description}</p>
    <div class="tag-row" style="margin-top:12px">${r.tags.map(t => `<span class="chip chip-muted">${t}</span>`).join('')}</div>
    <div class="between" style="margin-top:16px">
      <div><strong>${r.author}</strong><div class="muted" style="font-size:12px">${r.location} · ${r.helpers} helper interested</div></div>
      <span class="btn btn-outline">Open details</span>
    </div>
  </a>`).join('');
