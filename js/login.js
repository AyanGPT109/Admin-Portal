document.addEventListener('DOMContentLoaded', () => {
  AdminAuth.redirectIfAuthenticated();

  const form = document.getElementById('login-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const errorEl = document.getElementById('login-error');
    const btn = document.getElementById('login-btn');

    document.getElementById('email-error').textContent = '';
    document.getElementById('password-error').textContent = '';
    document.getElementById('email').classList.remove('error');
    document.getElementById('password').classList.remove('error');

    let valid = true;
    if (!email) {
      document.getElementById('email-error').textContent = 'Email is required';
      document.getElementById('email').classList.add('error');
      valid = false;
    }
    if (!password) {
      document.getElementById('password-error').textContent = 'Password is required';
      document.getElementById('password').classList.add('error');
      valid = false;
    }
    if (!valid) return;

    btn.disabled = true;
    btn.textContent = 'Signing in...';
    errorEl.classList.add('hidden');

    setTimeout(() => {
      if (AdminAuth.login(email, password)) {
        window.location.href = 'dashboard.html';
      } else {
        errorEl.classList.remove('hidden');
        btn.disabled = false;
        btn.textContent = 'Sign In';
      }
    }, 800);
  });
});
