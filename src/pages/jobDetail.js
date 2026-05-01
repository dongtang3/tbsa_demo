import { state } from '../main.js';
import { renderLayout } from './layout.js';
import { STATUS_CLASS, STATUS_LIST } from '../data.js';

export function renderJobDetail() {
  const job = state.jobs.find(j => j.id === state.currentJobId);
  if (!job) return renderLayout('Not Found', '<div class="empty-state"><h3>Job not found</h3></div>', state.currentUser?.role || 'admin');

  const role = state.currentUser?.role || 'admin';
  const diff = job.billing.finalPaidAmt - job.billing.originalAmt;
  const statusIdx = STATUS_LIST.indexOf(job.status);
  const progressPct = Math.round(((statusIdx + 1) / STATUS_LIST.length) * 100);

  const backPage = role === 'admin' ? 'admin-dashboard' : role === 'shop' ? 'shop-portal' : 'appraiser-portal';

  const content = `
    <div style="margin-bottom:20px">
      <button class="btn btn-secondary btn-sm" data-action="navigate" data-page="${backPage}">← Back</button>
    </div>

    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px">
      <div>
        <h2 style="font-size:1.4rem;font-weight:800;margin-bottom:4px">${job.roNumber}</h2>
        <span class="badge-status ${STATUS_CLASS[job.status]}" style="font-size:.82rem;padding:5px 14px">${job.status}</span>
      </div>
      <div style="display:flex;gap:8px">
        ${role === 'admin' && job.status === 'Intake' ? `<button class="btn btn-primary" style="width:auto" data-action="assign-job" data-jobid="${job.id}">📌 Assign</button>` : ''}
        ${role === 'admin' && job.status === 'Billing Ready' ? `<button class="btn btn-success" data-action="generate-invoice" data-jobid="${job.id}">📄 Generate Invoice</button>` : ''}
        ${role === 'admin' && job.status === 'Invoiced' ? `<button class="btn btn-success" data-action="mark-paid" data-jobid="${job.id}">✅ Mark Paid</button>` : ''}
        <button class="btn btn-secondary" data-action="add-note" data-jobid="${job.id}">📝 Add Note</button>
      </div>
    </div>

    <!-- Progress -->
    <div class="card" style="margin-bottom:20px">
      <div class="card-body padded">
        <div style="display:flex;justify-content:space-between;margin-bottom:8px">
          <span style="font-size:.78rem;font-weight:600;color:var(--gray-500)">Progress</span>
          <span style="font-size:.78rem;font-weight:700;color:var(--primary-600)">${progressPct}%</span>
        </div>
        <div class="progress-bar"><div class="fill" style="width:${progressPct}%"></div></div>
        <div style="display:flex;justify-content:space-between;margin-top:10px">
          ${STATUS_LIST.map((s, i) => `<span style="font-size:.62rem;color:${i <= statusIdx ? 'var(--primary-600)' : 'var(--gray-400)'};font-weight:${i <= statusIdx ? '700' : '400'}">${s}</span>`).join('')}
        </div>
      </div>
    </div>

    <div class="detail-grid">
      <!-- Left Column -->
      <div>
        <!-- Customer -->
        <div class="card" style="margin-bottom:20px">
          <div class="card-header"><h3>👤 Customer Info</h3></div>
          <div class="card-body padded">
            <div class="detail-row"><span class="label">Name</span><span class="value">${job.customer.name}</span></div>
            <div class="detail-row"><span class="label">Phone</span><span class="value">${job.customer.phone}</span></div>
            <div class="detail-row"><span class="label">Email</span><span class="value">${job.customer.email}</span></div>
          </div>
        </div>

        <!-- Vehicle -->
        <div class="card" style="margin-bottom:20px">
          <div class="card-header"><h3>🚗 Vehicle Details</h3></div>
          <div class="card-body padded">
            <div class="detail-row"><span class="label">Vehicle</span><span class="value">${job.vehicle.year} ${job.vehicle.make} ${job.vehicle.model}</span></div>
            <div class="detail-row"><span class="label">Color</span><span class="value">${job.vehicle.color}</span></div>
            <div class="detail-row"><span class="label">VIN</span><span class="value" style="font-size:.75rem;font-family:monospace">${job.vehicle.vin}</span></div>
            <div class="detail-row"><span class="label">Plate</span><span class="value">${job.vehicle.plate}</span></div>
          </div>
        </div>

        <!-- Insurance -->
        <div class="card" style="margin-bottom:20px">
          <div class="card-header"><h3>🛡️ Insurance / Claim</h3></div>
          <div class="card-body padded">
            <div class="detail-row"><span class="label">Company</span><span class="value">${job.insurance.company}</span></div>
            <div class="detail-row"><span class="label">Claim #</span><span class="value">${job.insurance.claimNumber}</span></div>
            <div class="detail-row"><span class="label">Adjuster</span><span class="value">${job.insurance.adjuster}</span></div>
            <div class="detail-row"><span class="label">Deductible</span><span class="value">$${job.insurance.deductible}</span></div>
          </div>
        </div>
      </div>

      <!-- Right Column -->
      <div>
        <!-- Billing -->
        <div class="card" style="margin-bottom:20px">
          <div class="card-header"><h3>💰 Billing</h3></div>
          <div class="card-body padded">
            <div class="detail-row"><span class="label">Original Amount</span><span class="value">$${job.billing.originalAmt.toLocaleString()}</span></div>
            <div class="detail-row"><span class="label">Requested Amount</span><span class="value" style="color:var(--primary-600)">$${job.billing.requestedAmt.toLocaleString()}</span></div>
            <div class="detail-row"><span class="label">Final Paid</span><span class="value" style="color:${job.billing.finalPaidAmt > 0 ? 'var(--green-500)' : 'var(--gray-400)'}">${job.billing.finalPaidAmt > 0 ? '$' + job.billing.finalPaidAmt.toLocaleString() : 'Pending'}</span></div>
            <div class="detail-row"><span class="label">Difference</span><span class="value" style="font-weight:800;color:${diff > 0 ? 'var(--green-500)' : 'var(--gray-400)'}">+$${Math.max(0, diff).toLocaleString()}</span></div>
            <div class="detail-row"><span class="label">Commission (30%)</span><span class="value">$${job.billing.commission.toLocaleString()}</span></div>
            <div class="detail-row"><span class="label">Invoice Status</span><span class="value">${job.billing.invoiceStatus}</span></div>
          </div>
        </div>

        <!-- Files -->
        <div class="card" style="margin-bottom:20px">
          <div class="card-header"><h3>📎 Files & Documents</h3></div>
          <div class="card-body padded">
            <div class="file-list">
              ${job.files.map(f => `
                <div class="file-item">
                  <span class="file-icon">${f.type === 'appraisal' ? '📄' : f.type === 'supplement' ? '📑' : f.type === 'final' ? '📋' : '🧾'}</span>
                  <span class="file-name">${f.name}</span>
                  <span class="file-size">${f.size}</span>
                </div>
              `).join('')}
            </div>
            <div style="margin-top:12px">
              <h4 style="font-size:.78rem;color:var(--gray-500);margin-bottom:8px">📷 Photos</h4>
              <div class="file-list">
                ${job.photos.map(p => `
                  <div class="file-item">
                    <span class="file-icon">🖼️</span>
                    <span class="file-name">${p.name}</span>
                    <span class="file-size">${p.size}</span>
                  </div>
                `).join('')}
              </div>
            </div>
            <div class="upload-area" style="margin-top:16px" data-action="upload-click" data-inputid="upload-detail-file">
              <div class="upload-icon">📤</div>
              <p>Click to upload additional files</p>
              <input type="file" id="upload-detail-file" style="display:none" multiple />
            </div>
          </div>
        </div>

        <!-- Notes -->
        <div class="card" style="margin-bottom:20px">
          <div class="card-header"><h3>📝 Notes</h3></div>
          <div class="card-body padded">
            <div class="notes-list">
              ${job.notes.map(n => `
                <div class="note-item">
                  <div class="note-meta">${n.author} — ${n.date}</div>
                  <div class="note-text">${n.text}</div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    </div>`;

  return renderLayout(`Job ${job.roNumber}`, content, role);
}
