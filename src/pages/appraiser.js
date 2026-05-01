import { state } from '../main.js';
import { renderLayout } from './layout.js';
import { STATUS_CLASS, STATUS_LIST } from '../data.js';

export function renderAppraiserPortal() {
  const name = state.currentUser?.name || '';
  const jobs = state.jobs.filter(j => j.assignedTo === name);
  const active = jobs.filter(j => !['Paid/Closed','Invoiced'].includes(j.status));

  const content = `
    <div style="margin-bottom:24px">
      <p style="color:var(--gray-500);font-size:.85rem">Welcome back, <strong>${name}</strong> — You have <strong>${active.length}</strong> active assignments.</p>
    </div>

    <div class="stats-grid" style="grid-template-columns: repeat(3, 1fr);">
      <div class="stat-card blue">
        <div class="stat-icon">📂</div>
        <div class="stat-value">${jobs.length}</div>
        <div class="stat-label">Total Assigned</div>
      </div>
      <div class="stat-card amber">
        <div class="stat-icon">⚙️</div>
        <div class="stat-value">${active.length}</div>
        <div class="stat-label">Active</div>
      </div>
      <div class="stat-card green">
        <div class="stat-icon">✅</div>
        <div class="stat-value">${jobs.filter(j=>['Paid/Closed','Invoiced'].includes(j.status)).length}</div>
        <div class="stat-label">Completed</div>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <h3>Assigned Files</h3>
      </div>
      <div class="card-body">
        ${jobs.length === 0 ? `
          <div class="empty-state">
            <div class="empty-icon">📭</div>
            <h3>No assignments yet</h3>
            <p>You'll see assigned files here once an admin assigns work to you.</p>
          </div>
        ` : `
        <table>
          <thead>
            <tr><th>RO #</th><th>Customer</th><th>Vehicle</th><th>Shop</th><th>Status</th><th>Original</th><th>Requested</th><th>Actions</th></tr>
          </thead>
          <tbody>
            ${jobs.map(j => {
              const nextStatuses = [];
              if (j.status === 'Assigned') nextStatuses.push('In Progress');
              if (j.status === 'In Progress') nextStatuses.push('Waiting Shop Supplement');
              if (j.status === 'Waiting Shop Supplement') nextStatuses.push('Billing Ready');
              return `
              <tr>
                <td style="font-weight:600;color:var(--primary-600);cursor:pointer" data-action="view-job" data-jobid="${j.id}">${j.roNumber}</td>
                <td>${j.customer.name}</td>
                <td>${j.vehicle.year} ${j.vehicle.make} ${j.vehicle.model}</td>
                <td>${j.shop}</td>
                <td><span class="badge-status ${STATUS_CLASS[j.status]}">${j.status}</span></td>
                <td>$${j.billing.originalAmt.toLocaleString()}</td>
                <td>$${j.billing.requestedAmt.toLocaleString()}</td>
                <td style="display:flex;gap:6px;flex-wrap:wrap">
                  ${nextStatuses.map(s => `<button class="btn btn-sm btn-primary" style="width:auto" data-action="update-status" data-jobid="${j.id}" data-status="${s}">${s === 'In Progress' ? '▶ Start' : s === 'Waiting Shop Supplement' ? '📤 Submit' : '✅ Complete'}</button>`).join('')}
                  <button class="btn btn-sm btn-secondary" data-action="add-note" data-jobid="${j.id}">📝 Note</button>
                  <button class="btn btn-sm btn-secondary" data-action="view-job" data-jobid="${j.id}">👁 View</button>
                </td>
              </tr>`;
            }).join('')}
          </tbody>
        </table>
        `}
      </div>
    </div>`;

  return renderLayout('Appraiser Portal', content, 'appraiser');
}
