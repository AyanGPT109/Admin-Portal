const AdminAuth = {
  STORAGE_KEY: 'healthcare_admin_auth',

  isAuthenticated() {
    return !!localStorage.getItem(this.STORAGE_KEY);
  },

  login(email, password) {
    if (!email || !password) return false;
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify({
      user: { email, name: 'Admin User' }
    }));
    return true;
  },

  logout() {
    localStorage.removeItem(this.STORAGE_KEY);
    window.location.href = 'index.html';
  },

  requireAuth() {
    if (!this.isAuthenticated()) {
      window.location.href = 'index.html';
      return false;
    }
    return true;
  },

  redirectIfAuthenticated() {
    if (this.isAuthenticated()) {
      window.location.href = 'dashboard.html';
    }
  }
};
