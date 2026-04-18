HH.injectNav('chat'); HH.injectFooter();
const list = document.getElementById('msgs'), to = document.getElementById('to');
HH.Store.state.users.forEach(u => { const o = document.createElement('option'); o.textContent = u.name; to.appendChild(o); });
function render() {
  list.innerHTML = HH.Store.state.messages.slice(-20).reverse().map(m => `
  <div class="msg"><div><strong>${m.from} → ${m.to}</strong><div class="muted" style="font-size:14px;margin-top:6px;line-height:1.5">${m.text}</div></div><span class="time">${m.time}</span></div>`).join('');
}
render();
document.getElementById('send').addEventListener('submit', e => {
  e.preventDefault();
  const text = document.getElementById('text').value.trim(); if (!text) return;
  const from = (HH.Store.state.currentUser && HH.Store.state.currentUser.name) || 'You';
  HH.Store.addMessage({ from, to: to.value, text }); document.getElementById('text').value = '';
  HH.toast('Message sent'); render();
});
