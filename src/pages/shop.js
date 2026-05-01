import { state } from '../main.js';
import { renderLayout } from './layout.js';
import { STATUS_CLASS } from '../data.js';

export function renderShopPortal() {
  const shopName = state.currentUser?.name || '';
  const jobs = state.jobs.filter(j => j.shop === shopName || state.currentUser?.role === 'shop');

  const content = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:24px">
      <div>
        <p style="color:var(--gray-500);font-size:.85rem">Welcome back, <strong>${shopName}</strong></p>
      </div>
      <button class="btn btn-primary" style="width:auto" data-action="open-new-job-modal" id="new-job-btn">
        ➕ Create New Job
      </button>
    </div>

    <div class="stats-grid" style="grid-template-columns: repeat(4, 1fr);">
      <div class="stat-card blue">
        <div class="stat-icon">📋</div>
        <div class="stat-value">${jobs.length}</div>
        <div class="stat-label">Total Jobs</div>
      </div>
      <div class="stat-card amber">
        <div class="stat-icon">⏳</div>
        <div class="stat-value">${jobs.filter(j=>['Intake','Assigned','In Progress'].includes(j.status)).length}</div>
        <div class="stat-label">Active</div>
      </div>
      <div class="stat-card green">
        <div class="stat-icon">✅</div>
        <div class="stat-value">${jobs.filter(j=>j.status==='Paid/Closed').length}</div>
        <div class="stat-label">Completed</div>
      </div>
      <div class="stat-card purple">
        <div class="stat-icon">💰</div>
        <div class="stat-value">$${jobs.reduce((s,j) => s + (j.billing.finalPaidAmt - j.billing.originalAmt), 0).toLocaleString()}</div>
        <div class="stat-label">Total Recovered</div>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <h3>My Jobs</h3>
      </div>
      <div class="card-body">
        ${jobs.length === 0 ? `
          <div class="empty-state">
            <div class="empty-icon">📭</div>
            <h3>No jobs yet</h3>
            <p>Click "Create New Job" to submit your first appraisal request.</p>
          </div>
        ` : `
        <table>
          <thead>
            <tr>
              <th>RO #</th><th>Customer</th><th>Vehicle</th><th>Status</th><th>Original</th><th>Requested</th><th>Final Paid</th><th>Updated</th>
            </tr>
          </thead>
          <tbody>
            ${jobs.map(j => `
              <tr data-action="view-job" data-jobid="${j.id}">
                <td style="font-weight:600;color:var(--primary-600)">${j.roNumber}</td>
                <td>${j.customer.name}</td>
                <td>${j.vehicle.year} ${j.vehicle.make} ${j.vehicle.model}</td>
                <td><span class="badge-status ${STATUS_CLASS[j.status]}">${j.status}</span></td>
                <td>$${j.billing.originalAmt.toLocaleString()}</td>
                <td>$${j.billing.requestedAmt.toLocaleString()}</td>
                <td>${j.billing.finalPaidAmt > 0 ? '$' + j.billing.finalPaidAmt.toLocaleString() : '—'}</td>
                <td style="color:var(--gray-400)">${j.updatedAt}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        `}
      </div>
    </div>`;

  return renderLayout('Shop Portal', content, 'shop');
}
