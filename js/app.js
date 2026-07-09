function showToast(message) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

function initTabs(root = document) {
  root.querySelectorAll('.tabs').forEach(group => {
    const buttons = group.querySelectorAll('.tab-btn');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.tab;
        buttons.forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
        const container = group.parentElement;
        container.querySelectorAll('.tab-content').forEach(panel => {
          panel.classList.toggle('active', panel.id === `tab-${tab}`);
        });
      });
    });
  });
}

function initLayoutInteractions() {
  document.getElementById('sidebar-toggle')?.addEventListener('click', () => {
    document.getElementById('sidebar')?.classList.toggle('collapsed');
  });

  const menuBtn = document.getElementById('user-menu-btn');
  const dropdown = document.getElementById('user-dropdown');
  menuBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdown?.classList.toggle('open');
  });
  document.addEventListener('click', () => dropdown?.classList.remove('open'));

  document.getElementById('logout-btn')?.addEventListener('click', () => {
    showToast('Logged out successfully');
    setTimeout(() => AdminAuth.logout(), 400);
  });

  document.querySelector('[data-save-settings]')?.addEventListener('click', () => {
    showToast('Settings saved successfully');
  });

  document.querySelector('[data-export-report]')?.addEventListener('click', () => {
    showToast('Report export started');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.body.dataset.page) {
    if (!AdminAuth.requireAuth()) return;
    initAppLayout();
    initLayoutInteractions();
  }
  initTabs();
});
