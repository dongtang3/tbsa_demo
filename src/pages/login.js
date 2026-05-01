export function renderLogin() {
  return `
  <div class="login-page">
    <div class="login-card">
      <div class="login-logo">
        <div class="icon-circle">🔧</div>
        <h1>The Body Shop Appraiser</h1>
        <p>Collision Repair Appraisal Management</p>
      </div>
      <div style="margin-bottom:20px">
        <label style="font-size:.78rem;font-weight:600;color:var(--gray-600);text-transform:uppercase;letter-spacing:.5px;display:block;margin-bottom:10px">Select Role</label>
        <div class="role-selector">
          <button class="role-btn active" data-action="select-role" data-role="admin">
            <span class="role-icon">👨‍💼</span> Admin
          </button>
          <button class="role-btn" data-action="select-role" data-role="shop">
            <span class="role-icon">🏪</span> Shop
          </button>
          <button class="role-btn" data-action="select-role" data-role="appraiser">
            <span class="role-icon">📋</span> Appraiser
          </button>
        </div>
      </div>
      <div class="form-group">
        <label>Email</label>
        <input type="email" value="admin@bsappraiser.com" id="login-email" />
      </div>
      <div class="form-group">
        <label>Password</label>
        <input type="password" value="••••••••" id="login-password" />
      </div>
      <button class="btn btn-primary" data-action="login" id="login-btn">
        Sign In →
      </button>
      <p style="text-align:center;margin-top:16px;font-size:.78rem;color:var(--gray-400)">
        Demo Mode — Click any role to sign in
      </p>
    </div>
  </div>`;
}
