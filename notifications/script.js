HH.injectNav('notifications'); HH.injectFooter();
function render() {
  document.getElementById('list').innerHTML = HH.Store.state.notifications.map((n, i) => `
    <div class="notif ${n.read ? 'read' : ''}">
      <div><strong>${n.title}</strong><div class="muted" style="font-size:12px;margin-top:4px">${n.type} · ${n.time}</div></div>
      <button class="btn btn-outline" data-i="${i}">${n.read ? 'Read' : 'Unread'}</button>
    </div>`).join('');
  document.querySelectorAll('[data-i]').forEach(b => b.addEventListener('click', () => {
    HH.Store.state.notifications[+b.dataset.i].read = true; HH.Store.save(); render();
  }));
}
document.getElementById('readAll').addEventListener('click', () => { HH.Store.state.notifications.forEach(n => n.read = true); HH.Store.save(); render(); HH.toast('All marked read'); });
render();
