import { state } from '../main.js';
import { renderLayout } from './layout.js';
import { STATUS_CLASS } from '../data.js';

export function renderBilling() {
  const jobs = state.jobs;
  const billingJobs = jobs.filter(j => ['Billing Ready','Invoiced','Paid/Closed'].includes(j.status));
  const totalOriginal = billingJobs.reduce((s, j) => s + j.billing.originalAmt, 0);
  const totalRequested = billingJobs.reduce((s, j) => s + j.billing.requestedAmt, 0);
  const totalPaid = billingJobs.reduce((s, j) => s + j.billing.finalPaidAmt, 0);
  const totalCommission = billingJobs.reduce((s, j) => s + j.billing.commission, 0);
  const totalDiff = totalPaid - totalOriginal;

  const content = `
    <div class="billing-summary" style="grid-template-columns: repeat(5, 1fr);">
      <div class="billing-item">
        <div class="amount">$${totalOriginal.toLocaleString()}</div>
        <div class="label">Original Total</div>
      </div>
      <div class="billing-item">
        <div class="amount" style="color:var(--primary-600)">$${totalRequested.toLocaleString()}</div>
        <div class="label">Requested Total</div>
      </div>
      <div class="billing-item">
        <div class="amount" style="color:var(--green-500)">$${totalPaid.toLocaleString()}</div>
        <div class="label">Total Paid</div>
      </div>
      <div class="billing-item">
        <div class="amount" style="color:var(--amber-500)">+$${Math.max(0, totalDiff).toLocaleString()}</div>
        <div class="label">Difference</div>
      </div>
      <div class="billing-item">
        <div class="amount" style="color:var(--purple-500)">$${totalCommission.toLocaleString()}</div>
        <div class="label">Commission</div>
      </div>
    </div>

    <div class="tabs">
      <button class="tab-btn active" onclick="this.parentElement.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));this.classList.add('active')">All</button>
      <button class="tab-btn" onclick="this.parentElement.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));this.classList.add('active')">Billing Ready</button>
      <button class="tab-btn" onclick="this.parentElement.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));this.classList.add('active')">Invoiced</button>
      <button class="tab-btn" onclick="this.parentElement.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));this.classList.add('active')">Paid</button>
    </div>

    <div class="card">
      <div class="card-header">
        <h3>Billing & Invoicing</h3>
      </div>
      <div class="card-body">
        <table>
          <thead>
            <tr>
              <th>RO #</th><th>Customer</th><th>Shop</th><th>Original</th><th>Requested</th><th>Final Paid</th><th>Difference</th><th>Commission</th><th>Invoice</th><th>Action</th>
            </tr>
          </thead>
          <tbody>
            ${billingJobs.map(j => {
              const d = j.billing.finalPaidAmt - j.billing.originalAmt;
              return `
              <tr data-action="view-job" data-jobid="${j.id}">
                <td style="font-weight:600;color:var(--primary-600)">${j.roNumber}</td>
                <td>${j.customer.name}</td>
                <td>${j.shop}</td>
                <td>$${j.billing.originalAmt.toLocaleString()}</td>
                <td style="color:var(--primary-600)">$${j.billing.requestedAmt.toLocaleString()}</td>
                <td style="color:var(--green-500);font-weight:600">${j.billing.finalPaidAmt > 0 ? '$' + j.billing.finalPaidAmt.toLocaleString() : '—'}</td>
                <td style="color:${d > 0 ? 'var(--green-500)' : 'var(--gray-400)'};font-weight:600">+$${Math.max(0, d).toLocaleString()}</td>
                <td style="color:var(--purple-500);font-weight:600">$${j.billing.commission.toLocaleString()}</td>
                <td><span class="badge-status ${j.billing.invoiceStatus === 'Paid' ? 'paid' : j.billing.invoiceStatus === 'Invoiced' ? 'invoiced' : 'billing-ready'}">${j.billing.invoiceStatus}</span></td>
                <td>
                  ${j.status === 'Billing Ready' ? `<button class="btn btn-sm btn-success" data-action="generate-invoice" data-jobid="${j.id}" onclick="event.stopPropagation()">Invoice</button>` : ''}
                  ${j.status === 'Invoiced' ? `<button class="btn btn-sm btn-success" data-action="mark-paid" data-jobid="${j.id}" onclick="event.stopPropagation()">Mark Paid</button>` : ''}
                  ${j.status === 'Paid/Closed' ? '<span style="color:var(--green-500);font-size:.8rem">✅ Done</span>' : ''}
                </td>
              </tr>`;
            }).join('')}
          </tbody>
        </table>
        ${billingJobs.length === 0 ? '<div class="empty-state"><div class="empty-icon">💰</div><h3>No billing items</h3><p>Jobs will appear here when they reach "Billing Ready" status.</p></div>' : ''}
      </div>
    </div>`;

  return renderLayout('Billing', content, 'admin');
}
