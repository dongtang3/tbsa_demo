import { state } from '../main.js';
import { renderLayout } from './layout.js';
import { APPRAISERS, SHOPS } from '../data.js';

export function renderAccounts() {
  const content = `
    <div class="tabs">
      <button class="tab-btn active" id="tab-appraisers" onclick="document.getElementById('panel-appraisers').style.display='block';document.getElementById('panel-shops').style.display='none';this.parentElement.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));this.classList.add('active')">Appraisers</button>
      <button class="tab-btn" id="tab-shops" onclick="document.getElementById('panel-shops').style.display='block';document.getElementById('panel-appraisers').style.display='none';this.parentElement.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));this.classList.add('active')">Shops</button>
    </div>

    <!-- Appraisers Panel -->
    <div id="panel-appraisers">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
        <p style="color:var(--gray-500);font-size:.85rem">Appraisers are <strong>invite/approval only</strong>. Send invites to contracted appraisers.</p>
        <button class="btn btn-primary" style="width:auto">✉️ Invite Appraiser</button>
      </div>
      <div class="card">
        <div class="card-body">
          <table>
            <thead>
              <tr><th>Name</th><th>Email</th><th>Phone</th><th>Status</th><th>Active Jobs</th><th>Action</th></tr>
            </thead>
            <tbody>
              ${APPRAISERS.map(a => `
                <tr>
                  <td style="font-weight:600">${a.name}</td>
                  <td>${a.email}</td>
                  <td>${a.phone}</td>
                  <td><span class="badge-status ${a.status === 'active' ? 'billing-ready' : 'waiting'}">${a.status === 'active' ? 'Active' : 'Pending Approval'}</span></td>
                  <td>${a.jobCount}</td>
                  <td>
                    ${a.status === 'pending' ? '<button class="btn btn-sm btn-success">Approve</button>' : '<button class="btn btn-sm btn-secondary">View</button>'}
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Shops Panel -->
    <div id="panel-shops" style="display:none">
      <div style="margin-bottom:16px">
        <p style="color:var(--gray-500);font-size:.85rem">Shops can <strong>self-signup</strong> with optional admin approval.</p>
      </div>
      <div class="card">
        <div class="card-body">
          <table>
            <thead>
              <tr><th>Shop Name</th><th>Email</th><th>Phone</th><th>Status</th><th>Total Jobs</th><th>Action</th></tr>
            </thead>
            <tbody>
              ${SHOPS.map(s => `
                <tr>
                  <td style="font-weight:600">${s.name}</td>
                  <td>${s.email}</td>
                  <td>${s.phone}</td>
                  <td><span class="badge-status ${s.status === 'approved' ? 'billing-ready' : 'waiting'}">${s.status === 'approved' ? 'Approved' : 'Pending Approval'}</span></td>
                  <td>${s.jobCount}</td>
                  <td>
                    ${s.status === 'pending' ? '<button class="btn btn-sm btn-success">Approve</button> <button class="btn btn-sm btn-danger">Reject</button>' : '<button class="btn btn-sm btn-secondary">View</button>'}
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>`;

  return renderLayout('Account Management', content, 'admin');
}
