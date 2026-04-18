HH.injectNav('leaderboard'); HH.injectFooter();
const sorted = [...HH.Store.state.users].sort((a, b) => b.trust - a.trust);
document.getElementById('ranks').innerHTML = sorted.map((u, i) => {
  const init = u.name.split(' ').map(w => w[0]).join('').slice(0, 2);
  return `<div class="rank"><div class="avatar">${init}</div>
    <div class="grow"><div style="display:flex;justify-content:space-between"><strong>#${i + 1} ${u.name}</strong><span class="muted" style="font-size:13px">${u.trust}%</span></div>
    <div class="muted" style="font-size:12px;margin-top:2px">${u.skills.join(', ')} · ${u.contributions} contributions</div>
    <div class="bar"><span style="width:${u.trust}%"></span></div></div></div>`;
}).join('');
document.getElementById('badges').innerHTML = sorted.map(u => `
  <div class="card card-light"><strong>${u.name}</strong>
  <div class="muted" style="font-size:13px;margin-top:4px">${(u.badges || []).join(' • ') || 'No badges yet'}</div>
  <div class="bar" style="margin-top:8px"><span style="width:${u.trust}%"></span></div></div>`).join('');
