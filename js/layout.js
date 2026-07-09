function buildSidebar(activePage) {
  const nav = APP_DATA.navItems.map(item => `
    <li>
      <a href="${item.href}" class="nav-link ${item.page === activePage ? 'active' : ''}">
        ${ICONS[item.icon]}
        <span>${item.label}</span>
      </a>
    </li>
  `).join('');

  return `
    <aside class="sidebar" id="sidebar">
      <div class="sidebar-header">
        <div class="sidebar-brand">
          <div class="sidebar-logo">HC</div>
          <span>HealthCare Admin</span>
        </div>
      </div>
      <nav class="sidebar-nav"><ul>${nav}</ul></nav>
      <button class="sidebar-toggle" id="sidebar-toggle" type="button" aria-label="Toggle sidebar">
        ${ICONS.chevron}
      </button>
    </aside>
  `;
}

function buildHeader() {
  return `
    <header class="header">
      <div class="header-search">
        ${ICONS.search}
        <input type="text" placeholder="Search patients, doctors, cases...">
      </div>
      <div class="header-actions">
        <button class="notification-btn" type="button" aria-label="Notifications">
          ${ICONS.bell}
          <span class="notification-badge">3</span>
        </button>
        <div class="user-menu">
          <button class="user-trigger" id="user-menu-btn" type="button">
            <div class="user-info">
              <div class="name">Admin User</div>
              <div class="role">Super Admin</div>
            </div>
            <div class="avatar">AU</div>
          </button>
          <div class="dropdown" id="user-dropdown">
            <div class="dropdown-label">My Account</div>
            <hr>
            <a href="profile.html" class="dropdown-item">${ICONS.user} Profile</a>
            <a href="settings.html" class="dropdown-item">${ICONS.settings} Settings</a>
            <hr>
            <button class="dropdown-item danger" id="logout-btn" type="button">${ICONS.logout} Log out</button>
          </div>
        </div>
      </div>
    </header>
  `;
}

function initAppLayout() {
  const shell = document.querySelector('[data-app-layout]');
  if (!shell) return;

  const activePage = document.body.dataset.page || '';
  const pageContent = shell.querySelector('[data-page-content]');
  if (!pageContent) return;

  shell.insertAdjacentHTML('afterbegin', buildSidebar(activePage));

  const mainArea = document.createElement('div');
  mainArea.className = 'main-area';
  mainArea.innerHTML = buildHeader();
  mainArea.appendChild(pageContent);
  shell.appendChild(mainArea);
}
