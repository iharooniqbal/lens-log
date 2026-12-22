const LL = window.LL || {};
LL.app = {
  init() {
    this.applyTheme();
    document.addEventListener('click', e => {
      if (e.target.closest('#nav-toggle')) document.body.classList.toggle('nav-open');
      if (e.target.closest('.nav-link')) document.body.classList.remove('nav-open');
    });
    LL.router.init();
  },
  applyTheme() {
    let t = LL.storage.getSettings().theme || 'system';
    if (t === 'system') t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
  },
  setTheme(theme) {
    const s = LL.storage.getSettings(); s.theme = theme; LL.storage.saveSettings(s); this.applyTheme();
  },
  loadSample() {
    LL.storage.saveItems([
      { id: 'i1', name: 'Sample Entry 1', category: 'demo', status: 'active', notes: 'Demo data for LensLog' },
      { id: 'i2', name: 'Sample Entry 2', category: 'demo', status: 'active', notes: '' }
    ]);
    LL.storage.saveLogs([
      { id: 'l1', title: 'Sample log entry', date: new Date().toISOString().slice(0,10), notes: 'Loaded from sample' }
    ]);
    LL.utils.toast('Sample data loaded', 'success');
    LL.router.navigate('dashboard');
  }
};
window.LL = LL;
