document.addEventListener('DOMContentLoaded', () => {
  LL.router.register('dashboard', el => LL.modules.dashboard.render(el));
  LL.router.register('items', el => LL.modules.items.render(el));
  LL.router.register('logs', el => LL.modules.logs.render(el));
  LL.router.register('settings', el => LL.modules.settings.render(el));
  LL.app.init();
});
