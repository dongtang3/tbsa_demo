// ===== APP STATE & ROUTER =====
import { USERS, JOBS, NOTIFICATIONS, APPRAISERS, SHOPS, STATUS_CLASS, STATUS_LIST, nextJobId } from './data.js';
import { renderLogin } from './pages/login.js';
import { renderAdminDashboard } from './pages/admin.js';
import { renderShopPortal } from './pages/shop.js';
import { renderAppraiserPortal } from './pages/appraiser.js';
import { renderJobDetail } from './pages/jobDetail.js';
import { renderBilling } from './pages/billing.js';
import { renderAccounts } from './pages/accounts.js';

export const state = {
  currentUser: null,
  currentPage: 'login',
  currentJobId: null,
  notifPanelOpen: false,
  jobs: JOBS,
  notifications: [...NOTIFICATIONS],
};

export function navigate(page, params = {}) {
  state.currentPage = page;
  if (params.jobId) state.currentJobId = params.jobId;
  render();
}

export function showToast(message, type = 'success') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; toast.style.transform = 'translateX(30px)'; setTimeout(() => toast.remove(), 300); }, 3000);
}

export function render() {
  const app = document.getElementById('app');
  switch (state.currentPage) {
    case 'login': app.innerHTML = renderLogin(); break;
    case 'admin-dashboard': app.innerHTML = renderAdminDashboard(); break;
    case 'shop-portal': app.innerHTML = renderShopPortal(); break;
    case 'appraiser-portal': app.innerHTML = renderAppraiserPortal(); break;
    case 'job-detail': app.innerHTML = renderJobDetail(); break;
    case 'billing': app.innerHTML = renderBilling(); break;
    case 'accounts': app.innerHTML = renderAccounts(); break;
    default: app.innerHTML = renderLogin();
  }
  bindEvents();
}

function bindEvents() {
  // Delegate all clicks
  document.removeEventListener('click', handleClick);
  document.addEventListener('click', handleClick);
}

function handleClick(e) {
  const target = e.target.closest('[data-action]');
  if (!target) return;
  const action = target.dataset.action;
  const params = { ...target.dataset };

  switch (action) {
    case 'login': handleLogin(params.role); break;
    case 'logout': state.currentUser = null; navigate('login'); break;
    case 'select-role': selectRole(target); break;
    case 'navigate': navigate(params.page, params); break;
    case 'view-job': navigate('job-detail', { jobId: parseInt(params.jobid) }); break;
    case 'toggle-notif': toggleNotifPanel(); break;
    case 'close-notif': state.notifPanelOpen = false; render(); break;
    case 'open-new-job-modal': openNewJobModal(); break;
    case 'submit-new-job': submitNewJob(); break;
    case 'close-modal': closeModal(); break;
    case 'assign-job': openAssignModal(parseInt(params.jobid)); break;
    case 'confirm-assign': confirmAssign(params); break;
    case 'update-status': updateJobStatus(parseInt(params.jobid), params.status); break;
    case 'add-note': openAddNoteModal(parseInt(params.jobid)); break;
    case 'submit-note': submitNote(parseInt(params.jobid)); break;
    case 'generate-invoice': generateInvoice(parseInt(params.jobid)); break;
    case 'mark-paid': markPaid(parseInt(params.jobid)); break;
    case 'upload-click': document.getElementById(params.inputid)?.click(); break;
  }
}

function selectRole(target) {
  document.querySelectorAll('.role-btn').forEach(b => b.classList.remove('active'));
  target.closest('.role-btn').classList.add('active');
}

function handleLogin(roleFromBtn) {
  const activeRole = document.querySelector('.role-btn.active');
  const role = roleFromBtn || (activeRole ? activeRole.dataset.role : 'admin');
  state.currentUser = USERS[role];
  if (role === 'admin') navigate('admin-dashboard');
  else if (role === 'shop') navigate('shop-portal');
  else if (role === 'appraiser') navigate('appraiser-portal');
}

function toggleNotifPanel() {
  state.notifPanelOpen = !state.notifPanelOpen;
  const panel = document.querySelector('.notif-panel');
  if (panel) panel.classList.toggle('open', state.notifPanelOpen);
  else render();
}

function openNewJobModal() {
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'modal-overlay';
  overlay.innerHTML = `
    <div class="modal" style="width:700px">
      <div class="modal-header">
        <h2>📋 Create New Job</h2>
        <button class="btn btn-icon btn-secondary" data-action="close-modal">✕</button>
      </div>
      <div class="modal-body">
        <div class="form-grid">
          <div class="form-group full"><h4 style="margin-bottom:4px">👤 Customer Information</h4></div>
          <div class="form-group"><label>Customer Name</label><input id="cust-name" value="Jane Smith" /></div>
          <div class="form-group"><label>Phone</label><input id="cust-phone" value="(555) 999-0001" /></div>
          <div class="form-group full"><label>Email</label><input id="cust-email" value="jane.smith@email.com" /></div>

          <div class="form-group full" style="margin-top:8px"><h4 style="margin-bottom:4px">🚗 Vehicle Details</h4></div>
          <div class="form-group"><label>Year</label><input id="veh-year" value="2025" /></div>
          <div class="form-group"><label>Make</label><input id="veh-make" value="Hyundai" /></div>
          <div class="form-group"><label>Model</label><input id="veh-model" value="Tucson" /></div>
          <div class="form-group"><label>Color</label><input id="veh-color" value="Blue" /></div>
          <div class="form-group"><label>VIN</label><input id="veh-vin" value="5NMS3DAJ1PH123456" /></div>
          <div class="form-group"><label>Plate</label><input id="veh-plate" value="HYN-2025" /></div>

          <div class="form-group full" style="margin-top:8px"><h4 style="margin-bottom:4px">🛡️ Insurance / Claim Info</h4></div>
          <div class="form-group"><label>Insurance Company</label><input id="ins-company" value="USAA" /></div>
          <div class="form-group"><label>Claim Number</label><input id="ins-claim" value="CLM-2026-NEW01" /></div>
          <div class="form-group"><label>Adjuster Name</label><input id="ins-adjuster" value="Karen White" /></div>
          <div class="form-group"><label>Deductible</label><input id="ins-deductible" type="number" value="500" /></div>

          <div class="form-group full" style="margin-top:8px"><h4 style="margin-bottom:4px">💰 Appraisal Amount</h4></div>
          <div class="form-group"><label>Original Appraisal Amount</label><input id="billing-original" type="number" value="5200" /></div>
          <div class="form-group"><label>Requested Amount</label><input id="billing-requested" type="number" value="8100" /></div>

          <div class="form-group full" style="margin-top:8px"><h4 style="margin-bottom:4px">📎 Upload Files</h4></div>
          <div class="form-group full">
            <div class="upload-area" data-action="upload-click" data-inputid="file-appraisal">
              <div class="upload-icon">📄</div>
              <p>Click to upload original appraisal (PDF)</p>
              <input type="file" id="file-appraisal" style="display:none" accept=".pdf" />
            </div>
          </div>
          <div class="form-group full">
            <div class="upload-area" data-action="upload-click" data-inputid="file-photos">
              <div class="upload-icon">📷</div>
              <p>Click to upload photos / documents</p>
              <input type="file" id="file-photos" style="display:none" multiple accept="image/*,.pdf" />
            </div>
          </div>

          <div class="form-group full"><label>Notes</label><textarea id="job-notes" placeholder="Describe the damage...">Front end collision, hood and bumper damaged.</textarea></div>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary" data-action="close-modal">Cancel</button>
        <button class="btn btn-primary" style="width:auto" data-action="submit-new-job">✓ Submit Job</button>
      </div>
    </div>`;
  document.body.appendChild(overlay);
}

function submitNewJob() {
  const id = nextJobId();
  const newJob = {
    id, roNumber: `RO-2026-${id}`, status: 'Intake',
    customer: { name: document.getElementById('cust-name')?.value || 'New Customer', phone: document.getElementById('cust-phone')?.value || '', email: document.getElementById('cust-email')?.value || '' },
    vehicle: { year: parseInt(document.getElementById('veh-year')?.value) || 2025, make: document.getElementById('veh-make')?.value || '', model: document.getElementById('veh-model')?.value || '', color: document.getElementById('veh-color')?.value || '', vin: document.getElementById('veh-vin')?.value || '', plate: document.getElementById('veh-plate')?.value || '' },
    insurance: { company: document.getElementById('ins-company')?.value || '', claimNumber: document.getElementById('ins-claim')?.value || '', adjuster: document.getElementById('ins-adjuster')?.value || '', adjusterPhone: '', deductible: parseInt(document.getElementById('ins-deductible')?.value) || 0 },
    shop: state.currentUser?.role === 'shop' ? state.currentUser.name : 'Tony\'s Auto Body',
    assignedTo: null,
    billing: { originalAmt: parseFloat(document.getElementById('billing-original')?.value) || 0, requestedAmt: parseFloat(document.getElementById('billing-requested')?.value) || 0, finalPaidAmt: 0, commission: 0, invoiceStatus: 'Pending' },
    files: [{ name: `Original_Appraisal_${id}.pdf`, type: 'appraisal', size: '2.0 MB', date: new Date().toISOString().split('T')[0] }],
    photos: [{ name: 'damage_photo.jpg', size: '1.2 MB', date: new Date().toISOString().split('T')[0] }],
    notes: [{ author: state.currentUser?.name || 'Shop', date: new Date().toLocaleString(), text: document.getElementById('job-notes')?.value || 'New job submitted.' }],
    createdAt: new Date().toISOString().split('T')[0], updatedAt: new Date().toISOString().split('T')[0],
  };
  state.jobs.unshift(newJob);
  state.notifications.unshift({ id: 'n' + Date.now(), title: 'New job submitted', body: `${newJob.shop} submitted ${newJob.roNumber}`, time: 'Just now', read: false, type: 'new-job' });
  closeModal();
  showToast(`Job ${newJob.roNumber} created successfully!`);
  render();
}

function openAssignModal(jobId) {
  const job = state.jobs.find(j => j.id === jobId);
  if (!job) return;
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'modal-overlay';
  overlay.innerHTML = `
    <div class="modal" style="width:420px">
      <div class="modal-header">
        <h2>📌 Assign ${job.roNumber}</h2>
        <button class="btn btn-icon btn-secondary" data-action="close-modal">✕</button>
      </div>
      <div class="modal-body">
        <p style="margin-bottom:16px;color:var(--gray-500);font-size:.85rem">Choose who will work this file:</p>
        <div style="display:flex;flex-direction:column;gap:8px">
          <button class="btn btn-secondary" style="justify-content:flex-start" data-action="confirm-assign" data-jobid="${jobId}" data-assignee="Mike Reynolds">
            👨‍💼 Work it myself (Mike Reynolds)
          </button>
          ${APPRAISERS.filter(a => a.status === 'active').map(a => `
            <button class="btn btn-secondary" style="justify-content:flex-start" data-action="confirm-assign" data-jobid="${jobId}" data-assignee="${a.name}">
              👤 ${a.name} (${a.jobCount} active jobs)
            </button>
          `).join('')}
        </div>
      </div>
    </div>`;
  document.body.appendChild(overlay);
}

function confirmAssign(params) {
  const job = state.jobs.find(j => j.id === parseInt(params.jobid));
  if (!job) return;
  job.assignedTo = params.assignee;
  job.status = 'Assigned';
  job.notes.push({ author: 'Mike Reynolds', date: new Date().toLocaleString(), text: `Assigned to ${params.assignee}.` });
  closeModal();
  showToast(`Job assigned to ${params.assignee}`);
  render();
}

function updateJobStatus(jobId, newStatus) {
  const job = state.jobs.find(j => j.id === jobId);
  if (!job) return;
  job.status = newStatus;
  job.updatedAt = new Date().toISOString().split('T')[0];
  job.notes.push({ author: state.currentUser?.name || 'System', date: new Date().toLocaleString(), text: `Status changed to "${newStatus}".` });
  if (newStatus === 'Billing Ready') {
    const diff = job.billing.requestedAmt - job.billing.originalAmt;
    job.billing.finalPaidAmt = job.billing.requestedAmt * 0.92;
    job.billing.commission = diff * 0.30;
    state.notifications.unshift({ id: 'n' + Date.now(), title: 'Billing ready', body: `${job.roNumber} is ready for invoicing`, time: 'Just now', read: false, type: 'billing' });
  }
  showToast(`Status updated to "${newStatus}"`);
  render();
}

function openAddNoteModal(jobId) {
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'modal-overlay';
  overlay.innerHTML = `
    <div class="modal" style="width:480px">
      <div class="modal-header">
        <h2>📝 Add Note</h2>
        <button class="btn btn-icon btn-secondary" data-action="close-modal">✕</button>
      </div>
      <div class="modal-body">
        <div class="form-group"><label>Note</label><textarea id="new-note-text" rows="4" placeholder="Enter your note..."></textarea></div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-secondary" data-action="close-modal">Cancel</button>
        <button class="btn btn-primary" style="width:auto" data-action="submit-note" data-jobid="${jobId}">Add Note</button>
      </div>
    </div>`;
  document.body.appendChild(overlay);
}

function submitNote(jobId) {
  const text = document.getElementById('new-note-text')?.value;
  if (!text) return;
  const job = state.jobs.find(j => j.id === jobId);
  if (!job) return;
  job.notes.push({ author: state.currentUser?.name || 'Unknown', date: new Date().toLocaleString(), text });
  closeModal();
  showToast('Note added');
  render();
}

function generateInvoice(jobId) {
  const job = state.jobs.find(j => j.id === jobId);
  if (!job) return;
  job.status = 'Invoiced';
  job.billing.invoiceStatus = 'Invoiced';
  job.files.push({ name: `Invoice_${jobId}.pdf`, type: 'invoice', size: '0.5 MB', date: new Date().toISOString().split('T')[0] });
  job.notes.push({ author: 'Mike Reynolds', date: new Date().toLocaleString(), text: `Invoice #INV-${jobId} generated and sent.` });
  showToast('Invoice generated!');
  render();
}

function markPaid(jobId) {
  const job = state.jobs.find(j => j.id === jobId);
  if (!job) return;
  job.status = 'Paid/Closed';
  job.billing.invoiceStatus = 'Paid';
  job.notes.push({ author: 'Mike Reynolds', date: new Date().toLocaleString(), text: 'Payment received. File closed.' });
  showToast('Payment recorded. File closed.');
  render();
}

function closeModal() {
  document.getElementById('modal-overlay')?.remove();
}

// Boot
render();
