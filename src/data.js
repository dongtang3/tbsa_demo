// ===== MOCK DATA =====
export const USERS = {
  admin: { id: 'u1', name: 'Mike Reynolds', email: 'admin@bsappraiser.com', role: 'admin', initials: 'MR' },
  shop: { id: 'u2', name: 'Tony\'s Auto Body', email: 'tony@autobody.com', role: 'shop', initials: 'TA' },
  appraiser: { id: 'u3', name: 'Sarah Chen', email: 'sarah@appraisals.com', role: 'appraiser', initials: 'SC' },
};

export const APPRAISERS = [
  { id: 'u3', name: 'Sarah Chen', email: 'sarah@appraisals.com', phone: '(555) 234-5678', status: 'active', jobCount: 5 },
  { id: 'u4', name: 'James Miller', email: 'james@appraisals.com', phone: '(555) 345-6789', status: 'active', jobCount: 3 },
  { id: 'u5', name: 'David Park', email: 'david@appraisals.com', phone: '(555) 456-7890', status: 'pending', jobCount: 0 },
];

export const SHOPS = [
  { id: 's1', name: 'Tony\'s Auto Body', email: 'tony@autobody.com', phone: '(555) 111-2222', status: 'approved', jobCount: 8 },
  { id: 's2', name: 'Premier Collision Center', email: 'info@premier.com', phone: '(555) 222-3333', status: 'approved', jobCount: 5 },
  { id: 's3', name: 'FastFix Body Shop', email: 'hello@fastfix.com', phone: '(555) 333-4444', status: 'pending', jobCount: 0 },
];

export const STATUS_LIST = ['Intake','Assigned','In Progress','Waiting Shop Supplement','Billing Ready','Invoiced','Paid/Closed'];

export const STATUS_CLASS = {
  'Intake': 'intake', 'Assigned': 'assigned', 'In Progress': 'in-progress',
  'Waiting Shop Supplement': 'waiting', 'Billing Ready': 'billing-ready',
  'Invoiced': 'invoiced', 'Paid/Closed': 'paid',
};

let jobIdCounter = 1008;
export function nextJobId() { return jobIdCounter++; }

export const JOBS = [
  {
    id: 1001, roNumber: 'RO-2026-1001', status: 'Intake',
    customer: { name: 'John Davis', phone: '(555) 100-2001', email: 'john.d@email.com' },
    vehicle: { year: 2023, make: 'Toyota', model: 'Camry', color: 'Silver', vin: '1HGCG5655WA041389', plate: 'ABC-1234' },
    insurance: { company: 'State Farm', claimNumber: 'CLM-2026-44210', adjuster: 'Mary Johnson', adjusterPhone: '(555) 600-1001', deductible: 500 },
    shop: 'Tony\'s Auto Body', assignedTo: null,
    billing: { originalAmt: 4850.00, requestedAmt: 7220.00, finalPaidAmt: 0, commission: 0, invoiceStatus: 'Pending' },
    files: [{ name: 'Original_Appraisal_1001.pdf', type: 'appraisal', size: '2.4 MB', date: '2026-04-28' }],
    photos: [{ name: 'front_damage.jpg', size: '1.1 MB', date: '2026-04-28' }, { name: 'rear_quarter.jpg', size: '0.9 MB', date: '2026-04-28' }],
    notes: [{ author: 'Tony\'s Auto Body', date: '2026-04-28 09:15', text: 'New job submitted. Front end collision, significant bumper and hood damage.' }],
    createdAt: '2026-04-28', updatedAt: '2026-04-28',
  },
  {
    id: 1002, roNumber: 'RO-2026-1002', status: 'Assigned',
    customer: { name: 'Lisa Park', phone: '(555) 100-2002', email: 'lisa.p@email.com' },
    vehicle: { year: 2024, make: 'Honda', model: 'Civic', color: 'Blue', vin: '2HGFG3B56PH507892', plate: 'XYZ-5678' },
    insurance: { company: 'GEICO', claimNumber: 'CLM-2026-55123', adjuster: 'Bob Smith', adjusterPhone: '(555) 600-2002', deductible: 1000 },
    shop: 'Tony\'s Auto Body', assignedTo: 'Sarah Chen',
    billing: { originalAmt: 6200.00, requestedAmt: 9800.00, finalPaidAmt: 0, commission: 0, invoiceStatus: 'Pending' },
    files: [{ name: 'Original_Appraisal_1002.pdf', type: 'appraisal', size: '3.1 MB', date: '2026-04-26' }],
    photos: [{ name: 'side_impact.jpg', size: '1.3 MB', date: '2026-04-26' }],
    notes: [
      { author: 'Tony\'s Auto Body', date: '2026-04-26 10:30', text: 'Side impact damage, driver door and fender need replacement.' },
      { author: 'Mike Reynolds', date: '2026-04-27 08:00', text: 'Assigned to Sarah Chen for field appraisal.' },
    ],
    createdAt: '2026-04-26', updatedAt: '2026-04-27',
  },
  {
    id: 1003, roNumber: 'RO-2026-1003', status: 'In Progress',
    customer: { name: 'Robert Kim', phone: '(555) 100-2003', email: 'r.kim@email.com' },
    vehicle: { year: 2022, make: 'Ford', model: 'F-150', color: 'White', vin: '1FTEW1EP5NFA12345', plate: 'TRK-9012' },
    insurance: { company: 'Progressive', claimNumber: 'CLM-2026-66789', adjuster: 'Jane Williams', adjusterPhone: '(555) 600-3003', deductible: 500 },
    shop: 'Premier Collision Center', assignedTo: 'Mike Reynolds',
    billing: { originalAmt: 8900.00, requestedAmt: 14500.00, finalPaidAmt: 0, commission: 0, invoiceStatus: 'Pending' },
    files: [
      { name: 'Original_Appraisal_1003.pdf', type: 'appraisal', size: '2.8 MB', date: '2026-04-22' },
      { name: 'Supplement_Draft_1003.pdf', type: 'supplement', size: '1.9 MB', date: '2026-04-25' },
    ],
    photos: [{ name: 'truck_front.jpg', size: '1.5 MB', date: '2026-04-22' }, { name: 'frame_damage.jpg', size: '2.0 MB', date: '2026-04-23' }],
    notes: [
      { author: 'Premier Collision Center', date: '2026-04-22 14:00', text: 'Front end collision with deer. Frame damage suspected.' },
      { author: 'Mike Reynolds', date: '2026-04-23 09:00', text: 'Working this file myself. Frame damage confirmed. Writing supplement.' },
      { author: 'Mike Reynolds', date: '2026-04-25 11:30', text: 'Supplement draft uploaded. Waiting for insurance review.' },
    ],
    createdAt: '2026-04-22', updatedAt: '2026-04-25',
  },
  {
    id: 1004, roNumber: 'RO-2026-1004', status: 'Waiting Shop Supplement',
    customer: { name: 'Emma Wilson', phone: '(555) 100-2004', email: 'emma.w@email.com' },
    vehicle: { year: 2025, make: 'Tesla', model: 'Model 3', color: 'Red', vin: '5YJ3E1EA1PF123456', plate: 'EV-3456' },
    insurance: { company: 'Allstate', claimNumber: 'CLM-2026-77456', adjuster: 'Tom Brown', adjusterPhone: '(555) 600-4004', deductible: 750 },
    shop: 'Tony\'s Auto Body', assignedTo: 'James Miller',
    billing: { originalAmt: 12000.00, requestedAmt: 18500.00, finalPaidAmt: 0, commission: 0, invoiceStatus: 'Pending' },
    files: [
      { name: 'Original_Appraisal_1004.pdf', type: 'appraisal', size: '3.5 MB', date: '2026-04-18' },
      { name: 'Supplement_1004.pdf', type: 'supplement', size: '2.2 MB', date: '2026-04-23' },
    ],
    photos: [{ name: 'tesla_rear.jpg', size: '1.8 MB', date: '2026-04-18' }],
    notes: [
      { author: 'Tony\'s Auto Body', date: '2026-04-18 11:00', text: 'Rear-end collision. Bumper, trunk lid, and sensor array damage.' },
      { author: 'James Miller', date: '2026-04-23 16:00', text: 'Supplement completed and submitted to insurance. Awaiting shop final supplement.' },
    ],
    createdAt: '2026-04-18', updatedAt: '2026-04-23',
  },
  {
    id: 1005, roNumber: 'RO-2026-1005', status: 'Billing Ready',
    customer: { name: 'Carlos Garcia', phone: '(555) 100-2005', email: 'c.garcia@email.com' },
    vehicle: { year: 2023, make: 'BMW', model: 'X5', color: 'Black', vin: '5UXCR6C05P9A78901', plate: 'LUX-7890' },
    insurance: { company: 'Liberty Mutual', claimNumber: 'CLM-2026-88234', adjuster: 'Amy Davis', adjusterPhone: '(555) 600-5005', deductible: 1000 },
    shop: 'Premier Collision Center', assignedTo: 'Sarah Chen',
    billing: { originalAmt: 9500.00, requestedAmt: 15200.00, finalPaidAmt: 14100.00, commission: 1380.00, invoiceStatus: 'Ready' },
    files: [
      { name: 'Original_Appraisal_1005.pdf', type: 'appraisal', size: '2.9 MB', date: '2026-04-10' },
      { name: 'Final_Supplement_1005.pdf', type: 'final', size: '3.8 MB', date: '2026-04-22' },
    ],
    photos: [{ name: 'bmw_front_left.jpg', size: '1.4 MB', date: '2026-04-10' }, { name: 'bmw_undercarriage.jpg', size: '1.7 MB', date: '2026-04-12' }],
    notes: [
      { author: 'Premier Collision Center', date: '2026-04-10 08:30', text: 'Front left collision. Multiple panels affected.' },
      { author: 'Sarah Chen', date: '2026-04-15 10:00', text: 'Field inspection completed. Supplement written and submitted.' },
      { author: 'Mike Reynolds', date: '2026-04-22 14:00', text: 'Final supplement received. Insurance paid $14,100. Ready for billing.' },
    ],
    createdAt: '2026-04-10', updatedAt: '2026-04-22',
  },
  {
    id: 1006, roNumber: 'RO-2026-1006', status: 'Invoiced',
    customer: { name: 'Nina Patel', phone: '(555) 100-2006', email: 'nina.p@email.com' },
    vehicle: { year: 2024, make: 'Mercedes', model: 'C300', color: 'White', vin: 'W1KAF4GB1PR123456', plate: 'MBZ-1234' },
    insurance: { company: 'Travelers', claimNumber: 'CLM-2026-99567', adjuster: 'Chris Lee', adjusterPhone: '(555) 600-6006', deductible: 500 },
    shop: 'Tony\'s Auto Body', assignedTo: 'Mike Reynolds',
    billing: { originalAmt: 7800.00, requestedAmt: 12400.00, finalPaidAmt: 11900.00, commission: 1230.00, invoiceStatus: 'Invoiced' },
    files: [
      { name: 'Original_Appraisal_1006.pdf', type: 'appraisal', size: '2.6 MB', date: '2026-04-05' },
      { name: 'Final_Supplement_1006.pdf', type: 'final', size: '4.1 MB', date: '2026-04-18' },
      { name: 'Invoice_1006.pdf', type: 'invoice', size: '0.5 MB', date: '2026-04-20' },
    ],
    photos: [{ name: 'merc_side.jpg', size: '1.2 MB', date: '2026-04-05' }],
    notes: [
      { author: 'Mike Reynolds', date: '2026-04-20 09:00', text: 'Invoice #INV-1006 sent to shop.' },
    ],
    createdAt: '2026-04-05', updatedAt: '2026-04-20',
  },
  {
    id: 1007, roNumber: 'RO-2026-1007', status: 'Paid/Closed',
    customer: { name: 'Alex Turner', phone: '(555) 100-2007', email: 'a.turner@email.com' },
    vehicle: { year: 2022, make: 'Chevrolet', model: 'Silverado', color: 'Gray', vin: '3GCUYDED1NG234567', plate: 'SLV-5678' },
    insurance: { company: 'Nationwide', claimNumber: 'CLM-2026-10345', adjuster: 'Pat Moore', adjusterPhone: '(555) 600-7007', deductible: 500 },
    shop: 'Premier Collision Center', assignedTo: 'James Miller',
    billing: { originalAmt: 5600.00, requestedAmt: 8900.00, finalPaidAmt: 8400.00, commission: 840.00, invoiceStatus: 'Paid' },
    files: [
      { name: 'Original_Appraisal_1007.pdf', type: 'appraisal', size: '2.1 MB', date: '2026-03-20' },
      { name: 'Final_Supplement_1007.pdf', type: 'final', size: '3.3 MB', date: '2026-04-05' },
      { name: 'Invoice_1007.pdf', type: 'invoice', size: '0.4 MB', date: '2026-04-08' },
    ],
    photos: [{ name: 'chevy_rear.jpg', size: '1.0 MB', date: '2026-03-20' }],
    notes: [
      { author: 'Mike Reynolds', date: '2026-04-12 11:00', text: 'Payment received. File closed.' },
    ],
    createdAt: '2026-03-20', updatedAt: '2026-04-12',
  },
];

export const NOTIFICATIONS = [
  { id: 'n1', title: 'New job submitted', body: 'Tony\'s Auto Body submitted RO-2026-1001', time: '2 hours ago', read: false, type: 'new-job' },
  { id: 'n2', title: 'Final supplement uploaded', body: 'Final supplement for RO-2026-1005 is ready', time: '5 hours ago', read: false, type: 'supplement' },
  { id: 'n3', title: 'Billing ready', body: 'RO-2026-1005 is ready for invoicing', time: '5 hours ago', read: false, type: 'billing' },
  { id: 'n4', title: 'Job assigned', body: 'RO-2026-1002 assigned to Sarah Chen', time: '1 day ago', read: true, type: 'assigned' },
  { id: 'n5', title: 'Payment received', body: 'Payment for RO-2026-1007 has been received', time: '3 days ago', read: true, type: 'payment' },
];
