HH.injectNav('dashboard'); HH.injectFooter();
const u = HH.Store.state.currentUser;
document.getElementById('hello').textContent = 'Welcome back' + (u ? ', ' + u.name.split(' ')[0] : '') + '.';
document.getElementById('trust').textContent = (u ? u.trust : 92) + '%';
const reqs = HH.Store.state.requests;
document.getElementById('open').textContent = reqs.filter(r => r.status !== 'Solved').length;
document.getElementById('solved').textContent = reqs.filter(r => r.status === 'Solved').length;
document.getElementById('helpers').textContent = HH.Store.state.users.length;
document.getElementById('activity').innerHTML = reqs.slice(0, 4).map(r => `
  <a href="../request-detail/index.html?id=${r.id}" class="act">
    <div><strong>${r.title}</strong><div class="muted" style="font-size:12px;margin-top:2px">${r.author} · ${r.category} · ${r.status}</div></div>
    <span class="chip ${r.urgency === 'High' ? 'chip-danger' : r.urgency === 'Medium' ? 'chip-warn' : ''}">${r.urgency}</span>
  </a>`).join('');
const s = document.createElement('style'); s.textContent = '.act{display:flex;justify-content:space-between;align-items:center;background:var(--surface);padding:14px 16px;border-radius:14px;border:1px solid var(--border);transition:.2s}.act:hover{transform:translateY(-1px);box-shadow:var(--shadow)}'; document.head.appendChild(s);
