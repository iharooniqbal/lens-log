const LL = window.LL || {}; LL.modules = LL.modules || {};
LL.modules.dashboard = {
  render(c) {
    const items = LL.storage.getItems();
    const logs = LL.storage.getLogs();
    c.innerHTML = `
      <div class="page-header"><h1>Dashboard</h1><p class="subtitle">Photography Gear Fitness & Workout Tracker Shoot Log</p></div>
      <div class="stats-grid">
        <div class="stat-card"><div class="stat-value">${items.length}</div><div class="stat-label">Gear</div></div>
        <div class="stat-card"><div class="stat-value">${logs.length}</div><div class="stat-label">Shoots</div></div>
      </div>
      <div class="dashboard-grid">
        <section class="panel"><div class="panel-header"><h2>Gear</h2><a href="#items" class="text-link">Manage</a></div>
          <div class="panel-body">${items.length === 0 ? '<div class="empty-state"><p>No entries yet.</p><button class="btn btn-primary btn-sm" id="ls">Load sample</button></div>' :
            '<ul class="mini-plant-list">' + items.slice(0,6).map(i => '<li><strong>' + LL.utils.escapeHtml(i.name) + '</strong><span class="muted">' + LL.utils.escapeHtml(i.category||'') + '</span></li>').join('') + '</ul>'}</div></section>
        <section class="panel"><div class="panel-header"><h2>Recent Shoots</h2><a href="#logs" class="text-link">All</a></div>
          <div class="panel-body">${logs.length === 0 ? '<p class="muted">No logs yet.</p>' :
            '<ul class="task-list">' + logs.slice().reverse().slice(0,5).map(l => '<li class="task-item"><div class="task-info"><div class="task-title">' + LL.utils.escapeHtml(l.title) + '</div><div class="task-meta">' + LL.utils.formatDate(l.date) + '</div></div></li>').join('') + '</ul>'}</div></section>
      </div>`;
    c.querySelector('#ls')?.addEventListener('click', () => LL.app.loadSample());
  }
};
window.LL = LL;
