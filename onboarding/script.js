HH.injectNav('home'); HH.injectFooter();
const skillsEl = document.getElementById('skills'), intEl = document.getElementById('interests');
const aiSkills = document.getElementById('ai-skills'), aiAreas = document.getElementById('ai-areas'), aiRole = document.getElementById('ai-role');
function recompute() {
  const text = (skillsEl.value + ' ' + intEl.value).toLowerCase();
  const tags = HH.Ai.suggestTags(text);
  aiSkills.textContent = tags.length ? tags.join(', ') : 'Add a skill or interest';
  const cat = HH.Ai.detectCategory(text);
  aiAreas.textContent = cat;
  aiRole.textContent = tags.length >= 3 ? 'Can Help' : 'Both';
}
[skillsEl, intEl].forEach(el => el.addEventListener('input', recompute));
document.getElementById('onboard').addEventListener('submit', e => {
  e.preventDefault();
  const u = HH.Store.state.currentUser || { id: 'u' + Date.now(), trust: 70, contributions: 0, badges: ['New Member'] };
  u.name = document.getElementById('name').value || u.name || 'New Member';
  u.skills = skillsEl.value.split(',').map(s => s.trim()).filter(Boolean);
  u.interests = intEl.value.split(',').map(s => s.trim()).filter(Boolean);
  u.location = document.getElementById('location').value || 'Remote';
  HH.Store.setUser(u); HH.toast('Profile saved');
  setTimeout(() => location.href = '../dashboard/index.html', 500);
});
