// Helplytics AI – shared LocalStorage + AI-like helpers + nav injection
(function () {
  const KEY = 'helplytics_v1';
  const seed = {
    currentUser: null,
    users: [
      { id: 'u1', name: 'Ayesha Khan', role: 'Both', location: 'Karachi', skills: ['Figma', 'UI/UX', 'HTML/CSS', 'Career Guidance'], interests: ['Hackathons', 'UI/UX', 'Community Building'], trust: 100, contributions: 35, badges: ['Design Ally', 'Fast Responder', 'Top Mentor'] },
      { id: 'u2', name: 'Hassan Ali', role: 'Can Help', location: 'Lahore', skills: ['JavaScript', 'React', 'Git/GitHub'], interests: ['Open Source'], trust: 88, contributions: 24, badges: ['Code Rescuer', 'Bug Hunter'] },
      { id: 'u3', name: 'Sara Noor', role: 'Both', location: 'Karachi', skills: ['Python', 'Data Analysis'], interests: ['ML'], trust: 74, contributions: 11, badges: ['Community Voice'] }
    ],
    requests: [
      { id: 'r1', title: 'Need help making my portfolio responsive before demo day', description: 'My HTML/CSS portfolio breaks on tablets and I need layout guidance before tomorrow evening.', category: 'Web Development', urgency: 'High', status: 'Solved', tags: ['HTML/CSS', 'Responsive', 'Portfolio'], author: 'Sara Noor', location: 'Karachi', helpers: 1, createdAt: Date.now() - 86400000 },
      { id: 'r2', title: 'Looking for Figma feedback on a volunteer event poster', description: 'I have a draft poster for a campus community event and want sharper hierarchy, spacing, and CTA copy.', category: 'Design', urgency: 'Medium', status: 'Open', tags: ['Figma', 'Poster', 'Design Review'], author: 'Ayesha Khan', location: 'Lahore', helpers: 1, createdAt: Date.now() - 3600000 * 5 },
      { id: 'r3', title: 'Need mock interview support for internship applications', description: 'Applying to frontend internships and need someone to practice behavioral and technical interview questions with me.', category: 'Career', urgency: 'Low', status: 'Solved', tags: ['Interview Prep', 'Career', 'Frontend'], author: 'Sara Noor', location: 'Remote', helpers: 2, createdAt: Date.now() - 3600000 * 20 }
    ],
    messages: [
      { from: 'Ayesha Khan', to: 'Sara Noor', text: 'I checked your portfolio request. Share the breakpoint screenshots and I can suggest fixes.', time: '09:45 AM' },
      { from: 'Hassan Ali', to: 'Ayesha Khan', text: 'Your event poster concept is solid. I would tighten the CTA and reduce the background texture.', time: '11:10 AM' }
    ],
    notifications: [
      { title: '"Need help" was marked as solved', type: 'Status', time: 'Just now', read: false },
      { title: 'Ayesha Khan offered help on "Need help"', type: 'Match', time: 'Just now', read: false },
      { title: 'Your request "Need help" is now live in the community feed', type: 'Request', time: 'Just now', read: false },
      { title: 'New helper matched to your responsive portfolio request', type: 'Match', time: '12 min ago', read: false },
      { title: 'Your trust score increased after a solved request', type: 'Reputation', time: '1 hr ago', read: false },
      { title: 'AI Center detected rising demand for interview prep', type: 'Insight', time: 'Today', read: true }
    ]
  };
  function load() {
    try { const raw = localStorage.getItem(KEY); if (!raw) { localStorage.setItem(KEY, JSON.stringify(seed)); return JSON.parse(JSON.stringify(seed)); } return JSON.parse(raw); } catch (e) { return JSON.parse(JSON.stringify(seed)); }
  }
  function save(state) { localStorage.setItem(KEY, JSON.stringify(state)); }
  const Store = {
    state: load(),
    save() { save(this.state); },
    reset() { localStorage.removeItem(KEY); this.state = load(); },
    addRequest(r) { r.id = 'r' + Date.now(); r.createdAt = Date.now(); r.helpers = 0; r.status = 'Open'; this.state.requests.unshift(r); this.save(); return r; },
    addMessage(m) { m.time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); this.state.messages.push(m); this.save(); },
    markSolved(id) { const r = this.state.requests.find(x => x.id === id); if (r) { r.status = 'Solved'; this.save(); } },
    offerHelp(id) { const r = this.state.requests.find(x => x.id === id); if (r) { r.helpers = (r.helpers || 0) + 1; this.save(); } },
    setUser(u) { this.state.currentUser = u; this.save(); },
    notify(title, type) { this.state.notifications.unshift({ title, type: type || 'Update', time: 'Just now', read: false }); this.save(); }
  };

  // AI-like helpers
  const SKILL_DICT = {
    'react': 'React', 'javascript': 'JavaScript', 'js': 'JavaScript', 'python': 'Python', 'figma': 'Figma', 'design': 'Design',
    'css': 'HTML/CSS', 'html': 'HTML/CSS', 'responsive': 'Responsive', 'portfolio': 'Portfolio', 'interview': 'Interview Prep',
    'career': 'Career', 'data': 'Data Analysis', 'ml': 'Machine Learning', 'ai': 'AI', 'poster': 'Poster', 'ui': 'UI/UX', 'ux': 'UI/UX',
    'git': 'Git/GitHub', 'github': 'Git/GitHub', 'node': 'Node.js', 'api': 'API'
  };
  const CATEGORY_RULES = [
    { kw: ['figma', 'poster', 'ui', 'ux', 'design', 'logo'], cat: 'Design' },
    { kw: ['react', 'javascript', 'js', 'html', 'css', 'responsive', 'portfolio', 'frontend', 'node', 'api'], cat: 'Web Development' },
    { kw: ['python', 'data', 'ml', 'ai', 'dataset', 'pandas'], cat: 'Data Science' },
    { kw: ['interview', 'resume', 'career', 'internship', 'job'], cat: 'Career' },
    { kw: ['community', 'event', 'volunteer'], cat: 'Community' }
  ];
  const Ai = {
    detectCategory(text = '') {
      const t = text.toLowerCase();
      for (const r of CATEGORY_RULES) { if (r.kw.some(k => t.includes(k))) return r.cat; }
      return 'Community';
    },
    detectUrgency(text = '') {
      const t = text.toLowerCase();
      if (/(urgent|asap|tomorrow|tonight|deadline|today)/.test(t)) return 'High';
      if (/(soon|this week|next week|before)/.test(t)) return 'Medium';
      return 'Low';
    },
    suggestTags(text = '') {
      const t = text.toLowerCase(); const found = new Set();
      Object.keys(SKILL_DICT).forEach(k => { if (t.includes(k)) found.add(SKILL_DICT[k]); });
      return Array.from(found).slice(0, 5);
    },
    summary(text = '', n = 20) {
      const words = text.trim().split(/\s+/);
      return words.slice(0, n).join(' ') + (words.length > n ? '…' : '');
    },
    rewrite(text = '') {
      if (!text.trim()) return 'Start describing the challenge to generate a stronger version.';
      const cat = this.detectCategory(text), urg = this.detectUrgency(text);
      return `${cat} request with ${urg.toLowerCase()} urgency. ${this.summary(text, 18)} Best matched with helpers experienced in this area.`;
    }
  };

  // Toast
  function toast(msg) {
    let el = document.querySelector('.toast');
    if (!el) { el = document.createElement('div'); el.className = 'toast'; document.body.appendChild(el); }
    el.textContent = msg; el.classList.add('show');
    clearTimeout(window.__t); window.__t = setTimeout(() => el.classList.remove('show'), 2200);
  }

  // Navbar injector
  function navHTML(active) {
    const links = [
      ['Home', '../landing/index.html', 'home'],
      ['Dashboard', '../dashboard/index.html', 'dashboard'],
      ['Explore', '../feed/index.html', 'feed'],
      ['Leaderboard', '../leaderboard/index.html', 'leaderboard'],
      ['AI Center', '../ai-center/index.html', 'ai'],
      ['Notifications', '../notifications/index.html', 'notifications'],
      ['Messages', '../chat/index.html', 'chat'],
      ['Profile', '../profile/index.html', 'profile']
    ];
    return `
      <nav class="nav"><div class="nav-inner">
        <a class="brand" href="../landing/index.html">
          <span class="brand-logo">H</span><span>HelpHub AI</span>
        </a>
        <div class="nav-links">
          ${links.map(([n, h, k]) => `<a href="${h}" class="${active === k ? 'active' : ''}">${n}</a>`).join('')}
        </div>
        <div class="nav-cta">
          <a class="btn btn-outline" href="../create-request/index.html">Post a request</a>
          <a class="btn btn-primary" href="../auth/login.html">Join</a>
        </div>
      </div></nav>`;
  }
  function injectNav(active) {
    const slot = document.getElementById('nav-slot');
    if (slot) slot.innerHTML = navHTML(active);
  }
  function injectFooter() {
    const slot = document.getElementById('footer-slot');
    if (slot) slot.innerHTML = `<footer class="footer">HelpHub AI · Community-powered support · Built with HTML, CSS & JavaScript · Data persists in your browser via LocalStorage.</footer>`;
  }

  window.HH = { Store, Ai, toast, injectNav, injectFooter };
})();
