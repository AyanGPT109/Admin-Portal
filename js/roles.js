document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('add-user-btn')?.addEventListener('click', () => {
    document.getElementById('add-user-modal')?.classList.remove('hidden');
  });

  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById('add-user-modal')?.classList.add('hidden');
    });
  });
});
