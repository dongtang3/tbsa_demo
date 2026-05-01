import { state } from '../main.js';
import { renderLayout } from './layout.js';
import { STATUS_CLASS } from '../data.js';

export function renderAdminDashboard() {
  const jobs = state.jobs;
  const counts = {
    intake: jobs.filter(j => j.status === 'Intake').length,
    assigned: jobs.filter(j => j.status === 'Assigned').length,
    inProgress: jobs.filter(j => j.status === 'In Progress').length,
    waiting: jobs.filter(j => j.status === 'Waiting Shop Supplement').length,
    billingReady: jobs.filter(j => j.status === 'Billing Ready').length,
    invoiced: jobs.filter(j => j.status === 'Invoiced').length,
    paid: jobs.filter(j => j.status === 'Paid/Closed').length,
  };
  const totalRevenue = jobs.filter(j => j.billing.finalPaidAmt > 0).reduce((s, j) => s + (j.billing.finalPaidAmt - j.billing.originalAmt), 0);
  const totalCommission = jobs.reduce((s, j) => s + j.billing.commission, 0);

  const content = `
    <div class="stats-grid">
      <div class="stat-card blue">
        <div class="stat-icon">📥</div>
        <div class="stat-value">${counts.intake}</div>
        <div class="stat-label">New Jobs</div>
      </div>
      <div class="stat-card purple">
        <div class="stat-icon">📌</div>
        <div class="stat-value">${counts.assigned}</div>
        <div class="stat-label">Assigned</div>
      </div>
      <div class="stat-card amber">
        <div class="stat-icon">⚙️</div>
        <div class="stat-value">${counts.inProgress}</div>
        <div class="stat-label">In Progress</div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">⏳</div>
        <div class="stat-value">${counts.waiting}</div>
        <div class="stat-label">Waiting Supplement</div>
      </div>
      <div class="stat-card green">
        <div class="stat-icon">💰</div>
        <div class="stat-value">${counts.billingReady}</div>
        <div class="stat-label">Billing Ready</div>
      </div>
    </div>

    <div class="stats-grid" style="grid-template-columns: repeat(3, 1fr); margin-bottom: 28px;">
      <div class="stat-card">
        <div class="stat-icon">📊</div>
        <div class="stat-value">${jobs.length}</div>
        <div class="stat-label">Total Jobs</div>
      </div>
      <div class="stat-card green">
        <div class="stat-icon">📈</div>
        <div class="stat-value">$${totalRevenue.toLocaleString('en-US', {minimumFractionDigits:0})}</div>
        <div class="stat-label">Total Recovery</div>
      </div>
      <div class="stat-card purple">
        <div class="stat-icon">💎</div>
        <div class="stat-value">$${totalCommission.toLocaleString('en-US', {minimumFractionDigits:0})}</div>
        <div class="stat-label">Total Commission</div>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <h3>All Jobs</h3>
        <div style="display:flex;gap:8px;align-items:center">
          <div class="search-box">
            <span class="search-icon">🔍</span>
            <input placeholder="Search jobs..." id="search-jobs" />
          </div>
        </div>
      </div>
      <div class="card-body">
        <table>
          <thead>
            <tr>
              <th>RO #</th><th>Customer</th><th>Vehicle</th><th>Shop</th><th>Assigned To</th><th>Status</th><th>Original</th><th>Requested</th><th>Action</th>
            </tr>
          </thead>
          <tbody>
            ${jobs.map(j => `
              <tr data-action="view-job" data-jobid="${j.id}">
                <td style="font-weight:600;color:var(--primary-600)">${j.roNumber}</td>
                <td>${j.customer.name}</td>
                <td>${j.vehicle.year} ${j.vehicle.make} ${j.vehicle.model}</td>
                <td>${j.shop}</td>
                <td>${j.assignedTo || '<span style="color:var(--gray-400)">Unassigned</span>'}</td>
                <td><span class="badge-status ${STATUS_CLASS[j.status]}">${j.status}</span></td>
                <td>$${j.billing.originalAmt.toLocaleString()}</td>
                <td>$${j.billing.requestedAmt.toLocaleString()}</td>
                <td>
                  ${j.status === 'Intake' ? `<button class="btn btn-sm btn-primary" style="width:auto" data-action="assign-job" data-jobid="${j.id}" onclick="event.stopPropagation()">Assign</button>` : ''}
                  ${j.status === 'Billing Ready' ? `<button class="btn btn-sm btn-success" data-action="generate-invoice" data-jobid="${j.id}" onclick="event.stopPropagation()">Invoice</button>` : ''}
                  ${j.status === 'Invoiced' ? `<button class="btn btn-sm btn-success" data-action="mark-paid" data-jobid="${j.id}" onclick="event.stopPropagation()">Mark Paid</button>` : ''}
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>`;

  return renderLayout('Dashboard', content, 'admin');
}
