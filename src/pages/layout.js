import { state } from '../main.js';
import { STATUS_CLASS } from '../data.js';

export function renderLayout(title, content, role) {
  const user = state.currentUser;
  const unreadCount = state.notifications.filter(n => !n.read).length;

  const adminNav = `
    <div class="nav-section">
      <div class="nav-section-title">Main</div>
      <div class="nav-item ${state.currentPage === 'admin-dashboard' ? 'active' : ''}" data-action="navigate" data-page="admin-dashboard">
        <span class="nav-icon">📊</span> Dashboard
        ${state.jobs.filter(j=>j.status==='Intake').length ? `<span class="badge">${state.jobs.filter(j=>j.status==='Intake').length}</span>` : ''}
      </div>
      <div class="nav-item ${state.currentPage === 'billing' ? 'active' : ''}" data-action="navigate" data-page="billing">
        <span class="nav-icon">💰</span> Billing
        ${state.jobs.filter(j=>j.status==='Billing Ready').length ? `<span class="badge">${state.jobs.filter(j=>j.status==='Billing Ready').length}</span>` : ''}
      </div>
      <div class="nav-item ${state.currentPage === 'accounts' ? 'active' : ''}" data-action="navigate" data-page="accounts">
        <span class="nav-icon">👥</span> Accounts
      </div>
    </div>
    <div class="nav-section">
      <div class="nav-section-title">Quick Stats</div>
      <div class="nav-item" style="cursor:default;opacity:.7">
        <span class="nav-icon">📥</span> New <span class="badge" style="background:var(--blue-500)">${state.jobs.filter(j=>j.status==='Intake').length}</span>
      </div>
      <div class="nav-item" style="cursor:default;opacity:.7">
        <span class="nav-icon">⚙️</span> In Progress <span class="badge" style="background:var(--amber-500)">${state.jobs.filter(j=>j.status==='In Progress').length}</span>
      </div>
      <div class="nav-item" style="cursor:default;opacity:.7">
        <span class="nav-icon">💰</span> Billing Ready <span class="badge" style="background:var(--green-500)">${state.jobs.filter(j=>j.status==='Billing Ready').length}</span>
      </div>
    </div>`;

  const shopNav = `
    <div class="nav-section">
      <div class="nav-section-title">Main</div>
      <div class="nav-item ${state.currentPage === 'shop-portal' ? 'active' : ''}" data-action="navigate" data-page="shop-portal">
        <span class="nav-icon">📋</span> My Jobs
      </div>
    </div>`;

  const appraiserNav = `
    <div class="nav-section">
      <div class="nav-section-title">Main</div>
      <div class="nav-item ${state.currentPage === 'appraiser-portal' ? 'active' : ''}" data-action="navigate" data-page="appraiser-portal">
        <span class="nav-icon">📋</span> Assigned Files
      </div>
    </div>`;

  const navMap = { admin: adminNav, shop: shopNav, appraiser: appraiserNav };

  return `
  <div class="app-layout">
    <aside class="sidebar">
      <div class="sidebar-brand">
        <div class="brand-icon">🔧</div>
        <div>
          <h2>BS Appraiser</h2>
          <span>${role === 'admin' ? 'Admin Panel' : role === 'shop' ? 'Shop Portal' : 'Appraiser Portal'}</span>
        </div>
      </div>
      <nav class="sidebar-nav">
        ${navMap[role] || ''}
      </nav>
      <div class="sidebar-footer">
        <div class="avatar">${user?.initials || '??'}</div>
        <div class="user-info">
          <strong>${user?.name || 'User'}</strong>
          <span>${user?.role?.charAt(0).toUpperCase() + user?.role?.slice(1) || ''}</span>
        </div>
        <button class="btn btn-icon" data-action="logout" title="Sign Out" style="color:var(--gray-400);font-size:1.1rem">⏻</button>
      </div>
    </aside>

    <main class="main-content">
      <header class="main-header">
        <div class="header-left">
          <h1>${title}</h1>
        </div>
        <div class="header-right">
          <button class="notification-bell" data-action="toggle-notif" id="notif-bell">
            🔔
            ${unreadCount > 0 ? '<span class="dot"></span>' : ''}
          </button>
        </div>
      </header>
      <div class="page-content">
        ${content}
      </div>
    </main>

    <div class="notif-panel ${state.notifPanelOpen ? 'open' : ''}">
      <div class="notif-panel-header">
        <h3>🔔 Notifications</h3>
        <button class="btn btn-icon btn-secondary" data-action="close-notif">✕</button>
      </div>
      <div class="notif-list">
        ${state.notifications.map(n => `
          <div class="notif-item ${n.read ? '' : 'unread'}">
            <div class="notif-title">${n.title}</div>
            <div style="font-size:.8rem;color:var(--gray-600);margin-top:2px">${n.body}</div>
            <div class="notif-time">${n.time}</div>
          </div>
        `).join('')}
      </div>
    </div>
  </div>`;
}
