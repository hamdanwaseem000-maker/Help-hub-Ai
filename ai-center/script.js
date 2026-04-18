HH.injectNav('ai'); HH.injectFooter();
const reqs = HH.Store.state.requests;
const counts = {}; reqs.forEach(r => counts[r.category] = (counts[r.category] || 0) + 1);
const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
document.getElementById('trend').textContent = top ? top[0] : '—';
document.getElementById('urg').textContent = reqs.filter(r => r.urgency === 'High').length;
document.getElementById('mentors').textContent = HH.Store.state.users.filter(u => u.trust >= 80).length;
document.getElementById('recs').innerHTML = reqs.map(r => `
  <a class="card card-light" href="../request-detail/index.html?id=${r.id}" style="display:block">
    <strong>${r.title}</strong>
    <p class="muted" style="font-size:13px;margin-top:6px;line-height:1.5">${HH.Ai.rewrite(r.description)}</p>
    <div class="tag-row" style="margin-top:10px"><span class="chip">${r.category}</span><span class="chip ${r.urgency === 'High' ? 'chip-danger' : r.urgency === 'Medium' ? 'chip-warn' : ''}">${r.urgency}</span></div>
  </a>`).join('');
