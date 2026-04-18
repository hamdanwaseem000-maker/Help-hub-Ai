HH.injectNav('profile'); HH.injectFooter();
const u = HH.Store.state.currentUser || HH.Store.state.users[0];
document.getElementById('hero').innerHTML = `<span class="eyebrow">PROFILE</span>
  <h1 class="display" style="color:#fff;margin-top:14px">${u.name}</h1>
  <p style="color:rgba(255,255,255,.72);margin-top:8px">${u.role || 'Both'} · ${u.location || 'Remote'}</p>`;
document.getElementById('public').innerHTML = `
  <div class="row-line"><span>Trust score</span><strong>${u.trust || 80}%</strong></div>
  <div class="row-line"><span>Contributions</span><strong>${u.contributions || 0}</strong></div>
  <div style="margin-top:14px"><div class="muted" style="font-size:13px;margin-bottom:6px">Skills</div><div class="tag-row">${(u.skills || []).map(s => `<span class="chip">${s}</span>`).join('') || '<span class="muted">No skills yet</span>'}</div></div>
  <div style="margin-top:14px"><div class="muted" style="font-size:13px;margin-bottom:6px">Badges</div><div class="tag-row">${(u.badges || []).map(b => `<span class="chip chip-success">${b}</span>`).join('') || '<span class="muted">No badges yet</span>'}</div></div>`;
document.getElementById('name').value = u.name || '';
document.getElementById('loc').value = u.location || '';
document.getElementById('skills').value = (u.skills || []).join(', ');
document.getElementById('interests').value = (u.interests || []).join(', ');
document.getElementById('edit').addEventListener('submit', e => {
  e.preventDefault();
  u.name = document.getElementById('name').value; u.location = document.getElementById('loc').value;
  u.skills = document.getElementById('skills').value.split(',').map(s => s.trim()).filter(Boolean);
  u.interests = document.getElementById('interests').value.split(',').map(s => s.trim()).filter(Boolean);
  HH.Store.setUser(u); HH.toast('Profile saved'); setTimeout(() => location.reload(), 400);
});
