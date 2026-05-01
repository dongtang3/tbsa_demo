(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const c of a.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&i(c)}).observe(document,{childList:!0,subtree:!0});function n(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(s){if(s.ep)return;s.ep=!0;const a=n(s);fetch(s.href,a)}})();const j={admin:{id:"u1",name:"Mike Reynolds",email:"admin@bsappraiser.com",role:"admin",initials:"MR"},shop:{id:"u2",name:"Tony's Auto Body",email:"tony@autobody.com",role:"shop",initials:"TA"},appraiser:{id:"u3",name:"Sarah Chen",email:"sarah@appraisals.com",role:"appraiser",initials:"SC"}},M=[{id:"u3",name:"Sarah Chen",email:"sarah@appraisals.com",phone:"(555) 234-5678",status:"active",jobCount:5},{id:"u4",name:"James Miller",email:"james@appraisals.com",phone:"(555) 345-6789",status:"active",jobCount:3},{id:"u5",name:"David Park",email:"david@appraisals.com",phone:"(555) 456-7890",status:"pending",jobCount:0}],N=[{id:"s1",name:"Tony's Auto Body",email:"tony@autobody.com",phone:"(555) 111-2222",status:"approved",jobCount:8},{id:"s2",name:"Premier Collision Center",email:"info@premier.com",phone:"(555) 222-3333",status:"approved",jobCount:5},{id:"s3",name:"FastFix Body Shop",email:"hello@fastfix.com",phone:"(555) 333-4444",status:"pending",jobCount:0}],f=["Intake","Assigned","In Progress","Waiting Shop Supplement","Billing Ready","Invoiced","Paid/Closed"],h={Intake:"intake",Assigned:"assigned","In Progress":"in-progress","Waiting Shop Supplement":"waiting","Billing Ready":"billing-ready",Invoiced:"invoiced","Paid/Closed":"paid"};let L=1008;function R(){return L++}const T=[{id:1001,roNumber:"RO-2026-1001",status:"Intake",customer:{name:"John Davis",phone:"(555) 100-2001",email:"john.d@email.com"},vehicle:{year:2023,make:"Toyota",model:"Camry",color:"Silver",vin:"1HGCG5655WA041389",plate:"ABC-1234"},insurance:{company:"State Farm",claimNumber:"CLM-2026-44210",adjuster:"Mary Johnson",adjusterPhone:"(555) 600-1001",deductible:500},shop:"Tony's Auto Body",assignedTo:null,billing:{originalAmt:4850,requestedAmt:7220,finalPaidAmt:0,commission:0,invoiceStatus:"Pending"},files:[{name:"Original_Appraisal_1001.pdf",type:"appraisal",size:"2.4 MB",date:"2026-04-28"}],photos:[{name:"front_damage.jpg",size:"1.1 MB",date:"2026-04-28"},{name:"rear_quarter.jpg",size:"0.9 MB",date:"2026-04-28"}],notes:[{author:"Tony's Auto Body",date:"2026-04-28 09:15",text:"New job submitted. Front end collision, significant bumper and hood damage."}],createdAt:"2026-04-28",updatedAt:"2026-04-28"},{id:1002,roNumber:"RO-2026-1002",status:"Assigned",customer:{name:"Lisa Park",phone:"(555) 100-2002",email:"lisa.p@email.com"},vehicle:{year:2024,make:"Honda",model:"Civic",color:"Blue",vin:"2HGFG3B56PH507892",plate:"XYZ-5678"},insurance:{company:"GEICO",claimNumber:"CLM-2026-55123",adjuster:"Bob Smith",adjusterPhone:"(555) 600-2002",deductible:1e3},shop:"Tony's Auto Body",assignedTo:"Sarah Chen",billing:{originalAmt:6200,requestedAmt:9800,finalPaidAmt:0,commission:0,invoiceStatus:"Pending"},files:[{name:"Original_Appraisal_1002.pdf",type:"appraisal",size:"3.1 MB",date:"2026-04-26"}],photos:[{name:"side_impact.jpg",size:"1.3 MB",date:"2026-04-26"}],notes:[{author:"Tony's Auto Body",date:"2026-04-26 10:30",text:"Side impact damage, driver door and fender need replacement."},{author:"Mike Reynolds",date:"2026-04-27 08:00",text:"Assigned to Sarah Chen for field appraisal."}],createdAt:"2026-04-26",updatedAt:"2026-04-27"},{id:1003,roNumber:"RO-2026-1003",status:"In Progress",customer:{name:"Robert Kim",phone:"(555) 100-2003",email:"r.kim@email.com"},vehicle:{year:2022,make:"Ford",model:"F-150",color:"White",vin:"1FTEW1EP5NFA12345",plate:"TRK-9012"},insurance:{company:"Progressive",claimNumber:"CLM-2026-66789",adjuster:"Jane Williams",adjusterPhone:"(555) 600-3003",deductible:500},shop:"Premier Collision Center",assignedTo:"Mike Reynolds",billing:{originalAmt:8900,requestedAmt:14500,finalPaidAmt:0,commission:0,invoiceStatus:"Pending"},files:[{name:"Original_Appraisal_1003.pdf",type:"appraisal",size:"2.8 MB",date:"2026-04-22"},{name:"Supplement_Draft_1003.pdf",type:"supplement",size:"1.9 MB",date:"2026-04-25"}],photos:[{name:"truck_front.jpg",size:"1.5 MB",date:"2026-04-22"},{name:"frame_damage.jpg",size:"2.0 MB",date:"2026-04-23"}],notes:[{author:"Premier Collision Center",date:"2026-04-22 14:00",text:"Front end collision with deer. Frame damage suspected."},{author:"Mike Reynolds",date:"2026-04-23 09:00",text:"Working this file myself. Frame damage confirmed. Writing supplement."},{author:"Mike Reynolds",date:"2026-04-25 11:30",text:"Supplement draft uploaded. Waiting for insurance review."}],createdAt:"2026-04-22",updatedAt:"2026-04-25"},{id:1004,roNumber:"RO-2026-1004",status:"Waiting Shop Supplement",customer:{name:"Emma Wilson",phone:"(555) 100-2004",email:"emma.w@email.com"},vehicle:{year:2025,make:"Tesla",model:"Model 3",color:"Red",vin:"5YJ3E1EA1PF123456",plate:"EV-3456"},insurance:{company:"Allstate",claimNumber:"CLM-2026-77456",adjuster:"Tom Brown",adjusterPhone:"(555) 600-4004",deductible:750},shop:"Tony's Auto Body",assignedTo:"James Miller",billing:{originalAmt:12e3,requestedAmt:18500,finalPaidAmt:0,commission:0,invoiceStatus:"Pending"},files:[{name:"Original_Appraisal_1004.pdf",type:"appraisal",size:"3.5 MB",date:"2026-04-18"},{name:"Supplement_1004.pdf",type:"supplement",size:"2.2 MB",date:"2026-04-23"}],photos:[{name:"tesla_rear.jpg",size:"1.8 MB",date:"2026-04-18"}],notes:[{author:"Tony's Auto Body",date:"2026-04-18 11:00",text:"Rear-end collision. Bumper, trunk lid, and sensor array damage."},{author:"James Miller",date:"2026-04-23 16:00",text:"Supplement completed and submitted to insurance. Awaiting shop final supplement."}],createdAt:"2026-04-18",updatedAt:"2026-04-23"},{id:1005,roNumber:"RO-2026-1005",status:"Billing Ready",customer:{name:"Carlos Garcia",phone:"(555) 100-2005",email:"c.garcia@email.com"},vehicle:{year:2023,make:"BMW",model:"X5",color:"Black",vin:"5UXCR6C05P9A78901",plate:"LUX-7890"},insurance:{company:"Liberty Mutual",claimNumber:"CLM-2026-88234",adjuster:"Amy Davis",adjusterPhone:"(555) 600-5005",deductible:1e3},shop:"Premier Collision Center",assignedTo:"Sarah Chen",billing:{originalAmt:9500,requestedAmt:15200,finalPaidAmt:14100,commission:1380,invoiceStatus:"Ready"},files:[{name:"Original_Appraisal_1005.pdf",type:"appraisal",size:"2.9 MB",date:"2026-04-10"},{name:"Final_Supplement_1005.pdf",type:"final",size:"3.8 MB",date:"2026-04-22"}],photos:[{name:"bmw_front_left.jpg",size:"1.4 MB",date:"2026-04-10"},{name:"bmw_undercarriage.jpg",size:"1.7 MB",date:"2026-04-12"}],notes:[{author:"Premier Collision Center",date:"2026-04-10 08:30",text:"Front left collision. Multiple panels affected."},{author:"Sarah Chen",date:"2026-04-15 10:00",text:"Field inspection completed. Supplement written and submitted."},{author:"Mike Reynolds",date:"2026-04-22 14:00",text:"Final supplement received. Insurance paid $14,100. Ready for billing."}],createdAt:"2026-04-10",updatedAt:"2026-04-22"},{id:1006,roNumber:"RO-2026-1006",status:"Invoiced",customer:{name:"Nina Patel",phone:"(555) 100-2006",email:"nina.p@email.com"},vehicle:{year:2024,make:"Mercedes",model:"C300",color:"White",vin:"W1KAF4GB1PR123456",plate:"MBZ-1234"},insurance:{company:"Travelers",claimNumber:"CLM-2026-99567",adjuster:"Chris Lee",adjusterPhone:"(555) 600-6006",deductible:500},shop:"Tony's Auto Body",assignedTo:"Mike Reynolds",billing:{originalAmt:7800,requestedAmt:12400,finalPaidAmt:11900,commission:1230,invoiceStatus:"Invoiced"},files:[{name:"Original_Appraisal_1006.pdf",type:"appraisal",size:"2.6 MB",date:"2026-04-05"},{name:"Final_Supplement_1006.pdf",type:"final",size:"4.1 MB",date:"2026-04-18"},{name:"Invoice_1006.pdf",type:"invoice",size:"0.5 MB",date:"2026-04-20"}],photos:[{name:"merc_side.jpg",size:"1.2 MB",date:"2026-04-05"}],notes:[{author:"Mike Reynolds",date:"2026-04-20 09:00",text:"Invoice #INV-1006 sent to shop."}],createdAt:"2026-04-05",updatedAt:"2026-04-20"},{id:1007,roNumber:"RO-2026-1007",status:"Paid/Closed",customer:{name:"Alex Turner",phone:"(555) 100-2007",email:"a.turner@email.com"},vehicle:{year:2022,make:"Chevrolet",model:"Silverado",color:"Gray",vin:"3GCUYDED1NG234567",plate:"SLV-5678"},insurance:{company:"Nationwide",claimNumber:"CLM-2026-10345",adjuster:"Pat Moore",adjusterPhone:"(555) 600-7007",deductible:500},shop:"Premier Collision Center",assignedTo:"James Miller",billing:{originalAmt:5600,requestedAmt:8900,finalPaidAmt:8400,commission:840,invoiceStatus:"Paid"},files:[{name:"Original_Appraisal_1007.pdf",type:"appraisal",size:"2.1 MB",date:"2026-03-20"},{name:"Final_Supplement_1007.pdf",type:"final",size:"3.3 MB",date:"2026-04-05"},{name:"Invoice_1007.pdf",type:"invoice",size:"0.4 MB",date:"2026-04-08"}],photos:[{name:"chevy_rear.jpg",size:"1.0 MB",date:"2026-03-20"}],notes:[{author:"Mike Reynolds",date:"2026-04-12 11:00",text:"Payment received. File closed."}],createdAt:"2026-03-20",updatedAt:"2026-04-12"}],E=[{id:"n1",title:"New job submitted",body:"Tony's Auto Body submitted RO-2026-1001",time:"2 hours ago",read:!1,type:"new-job"},{id:"n2",title:"Final supplement uploaded",body:"Final supplement for RO-2026-1005 is ready",time:"5 hours ago",read:!1,type:"supplement"},{id:"n3",title:"Billing ready",body:"RO-2026-1005 is ready for invoicing",time:"5 hours ago",read:!1,type:"billing"},{id:"n4",title:"Job assigned",body:"RO-2026-1002 assigned to Sarah Chen",time:"1 day ago",read:!0,type:"assigned"},{id:"n5",title:"Payment received",body:"Payment for RO-2026-1007 has been received",time:"3 days ago",read:!0,type:"payment"}];function B(){return`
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
  </div>`}function m(t,e,n){var d,u;const i=l.currentUser,s=l.notifications.filter(r=>!r.read).length,a=`
    <div class="nav-section">
      <div class="nav-section-title">Main</div>
      <div class="nav-item ${l.currentPage==="admin-dashboard"?"active":""}" data-action="navigate" data-page="admin-dashboard">
        <span class="nav-icon">📊</span> Dashboard
        ${l.jobs.filter(r=>r.status==="Intake").length?`<span class="badge">${l.jobs.filter(r=>r.status==="Intake").length}</span>`:""}
      </div>
      <div class="nav-item ${l.currentPage==="billing"?"active":""}" data-action="navigate" data-page="billing">
        <span class="nav-icon">💰</span> Billing
        ${l.jobs.filter(r=>r.status==="Billing Ready").length?`<span class="badge">${l.jobs.filter(r=>r.status==="Billing Ready").length}</span>`:""}
      </div>
      <div class="nav-item ${l.currentPage==="accounts"?"active":""}" data-action="navigate" data-page="accounts">
        <span class="nav-icon">👥</span> Accounts
      </div>
    </div>
    <div class="nav-section">
      <div class="nav-section-title">Quick Stats</div>
      <div class="nav-item" style="cursor:default;opacity:.7">
        <span class="nav-icon">📥</span> New <span class="badge" style="background:var(--blue-500)">${l.jobs.filter(r=>r.status==="Intake").length}</span>
      </div>
      <div class="nav-item" style="cursor:default;opacity:.7">
        <span class="nav-icon">⚙️</span> In Progress <span class="badge" style="background:var(--amber-500)">${l.jobs.filter(r=>r.status==="In Progress").length}</span>
      </div>
      <div class="nav-item" style="cursor:default;opacity:.7">
        <span class="nav-icon">💰</span> Billing Ready <span class="badge" style="background:var(--green-500)">${l.jobs.filter(r=>r.status==="Billing Ready").length}</span>
      </div>
    </div>`,c=`
    <div class="nav-section">
      <div class="nav-section-title">Main</div>
      <div class="nav-item ${l.currentPage==="shop-portal"?"active":""}" data-action="navigate" data-page="shop-portal">
        <span class="nav-icon">📋</span> My Jobs
      </div>
    </div>`,p=`
    <div class="nav-section">
      <div class="nav-section-title">Main</div>
      <div class="nav-item ${l.currentPage==="appraiser-portal"?"active":""}" data-action="navigate" data-page="appraiser-portal">
        <span class="nav-icon">📋</span> Assigned Files
      </div>
    </div>`;return`
  <div class="app-layout">
    <aside class="sidebar">
      <div class="sidebar-brand">
        <div class="brand-icon">🔧</div>
        <div>
          <h2>BS Appraiser</h2>
          <span>${n==="admin"?"Admin Panel":n==="shop"?"Shop Portal":"Appraiser Portal"}</span>
        </div>
      </div>
      <nav class="sidebar-nav">
        ${{admin:a,shop:c,appraiser:p}[n]||""}
      </nav>
      <div class="sidebar-footer">
        <div class="avatar">${(i==null?void 0:i.initials)||"??"}</div>
        <div class="user-info">
          <strong>${(i==null?void 0:i.name)||"User"}</strong>
          <span>${((d=i==null?void 0:i.role)==null?void 0:d.charAt(0).toUpperCase())+((u=i==null?void 0:i.role)==null?void 0:u.slice(1))||""}</span>
        </div>
        <button class="btn btn-icon" data-action="logout" title="Sign Out" style="color:var(--gray-400);font-size:1.1rem">⏻</button>
      </div>
    </aside>

    <main class="main-content">
      <header class="main-header">
        <div class="header-left">
          <h1>${t}</h1>
        </div>
        <div class="header-right">
          <button class="notification-bell" data-action="toggle-notif" id="notif-bell">
            🔔
            ${s>0?'<span class="dot"></span>':""}
          </button>
        </div>
      </header>
      <div class="page-content">
        ${e}
      </div>
    </main>

    <div class="notif-panel ${l.notifPanelOpen?"open":""}">
      <div class="notif-panel-header">
        <h3>🔔 Notifications</h3>
        <button class="btn btn-icon btn-secondary" data-action="close-notif">✕</button>
      </div>
      <div class="notif-list">
        ${l.notifications.map(r=>`
          <div class="notif-item ${r.read?"":"unread"}">
            <div class="notif-title">${r.title}</div>
            <div style="font-size:.8rem;color:var(--gray-600);margin-top:2px">${r.body}</div>
            <div class="notif-time">${r.time}</div>
          </div>
        `).join("")}
      </div>
    </div>
  </div>`}function O(){const t=l.jobs,e={intake:t.filter(a=>a.status==="Intake").length,assigned:t.filter(a=>a.status==="Assigned").length,inProgress:t.filter(a=>a.status==="In Progress").length,waiting:t.filter(a=>a.status==="Waiting Shop Supplement").length,billingReady:t.filter(a=>a.status==="Billing Ready").length,invoiced:t.filter(a=>a.status==="Invoiced").length,paid:t.filter(a=>a.status==="Paid/Closed").length},n=t.filter(a=>a.billing.finalPaidAmt>0).reduce((a,c)=>a+(c.billing.finalPaidAmt-c.billing.originalAmt),0),i=t.reduce((a,c)=>a+c.billing.commission,0),s=`
    <div class="stats-grid">
      <div class="stat-card blue">
        <div class="stat-icon">📥</div>
        <div class="stat-value">${e.intake}</div>
        <div class="stat-label">New Jobs</div>
      </div>
      <div class="stat-card purple">
        <div class="stat-icon">📌</div>
        <div class="stat-value">${e.assigned}</div>
        <div class="stat-label">Assigned</div>
      </div>
      <div class="stat-card amber">
        <div class="stat-icon">⚙️</div>
        <div class="stat-value">${e.inProgress}</div>
        <div class="stat-label">In Progress</div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">⏳</div>
        <div class="stat-value">${e.waiting}</div>
        <div class="stat-label">Waiting Supplement</div>
      </div>
      <div class="stat-card green">
        <div class="stat-icon">💰</div>
        <div class="stat-value">${e.billingReady}</div>
        <div class="stat-label">Billing Ready</div>
      </div>
    </div>

    <div class="stats-grid" style="grid-template-columns: repeat(3, 1fr); margin-bottom: 28px;">
      <div class="stat-card">
        <div class="stat-icon">📊</div>
        <div class="stat-value">${t.length}</div>
        <div class="stat-label">Total Jobs</div>
      </div>
      <div class="stat-card green">
        <div class="stat-icon">📈</div>
        <div class="stat-value">$${n.toLocaleString("en-US",{minimumFractionDigits:0})}</div>
        <div class="stat-label">Total Recovery</div>
      </div>
      <div class="stat-card purple">
        <div class="stat-icon">💎</div>
        <div class="stat-value">$${i.toLocaleString("en-US",{minimumFractionDigits:0})}</div>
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
            ${t.map(a=>`
              <tr data-action="view-job" data-jobid="${a.id}">
                <td style="font-weight:600;color:var(--primary-600)">${a.roNumber}</td>
                <td>${a.customer.name}</td>
                <td>${a.vehicle.year} ${a.vehicle.make} ${a.vehicle.model}</td>
                <td>${a.shop}</td>
                <td>${a.assignedTo||'<span style="color:var(--gray-400)">Unassigned</span>'}</td>
                <td><span class="badge-status ${h[a.status]}">${a.status}</span></td>
                <td>$${a.billing.originalAmt.toLocaleString()}</td>
                <td>$${a.billing.requestedAmt.toLocaleString()}</td>
                <td>
                  ${a.status==="Intake"?`<button class="btn btn-sm btn-primary" style="width:auto" data-action="assign-job" data-jobid="${a.id}" onclick="event.stopPropagation()">Assign</button>`:""}
                  ${a.status==="Billing Ready"?`<button class="btn btn-sm btn-success" data-action="generate-invoice" data-jobid="${a.id}" onclick="event.stopPropagation()">Invoice</button>`:""}
                  ${a.status==="Invoiced"?`<button class="btn btn-sm btn-success" data-action="mark-paid" data-jobid="${a.id}" onclick="event.stopPropagation()">Mark Paid</button>`:""}
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>`;return m("Dashboard",s,"admin")}function z(){var i;const t=((i=l.currentUser)==null?void 0:i.name)||"",e=l.jobs.filter(s=>{var a;return s.shop===t||((a=l.currentUser)==null?void 0:a.role)==="shop"}),n=`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:24px">
      <div>
        <p style="color:var(--gray-500);font-size:.85rem">Welcome back, <strong>${t}</strong></p>
      </div>
      <button class="btn btn-primary" style="width:auto" data-action="open-new-job-modal" id="new-job-btn">
        ➕ Create New Job
      </button>
    </div>

    <div class="stats-grid" style="grid-template-columns: repeat(4, 1fr);">
      <div class="stat-card blue">
        <div class="stat-icon">📋</div>
        <div class="stat-value">${e.length}</div>
        <div class="stat-label">Total Jobs</div>
      </div>
      <div class="stat-card amber">
        <div class="stat-icon">⏳</div>
        <div class="stat-value">${e.filter(s=>["Intake","Assigned","In Progress"].includes(s.status)).length}</div>
        <div class="stat-label">Active</div>
      </div>
      <div class="stat-card green">
        <div class="stat-icon">✅</div>
        <div class="stat-value">${e.filter(s=>s.status==="Paid/Closed").length}</div>
        <div class="stat-label">Completed</div>
      </div>
      <div class="stat-card purple">
        <div class="stat-icon">💰</div>
        <div class="stat-value">$${e.reduce((s,a)=>s+(a.billing.finalPaidAmt-a.billing.originalAmt),0).toLocaleString()}</div>
        <div class="stat-label">Total Recovered</div>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <h3>My Jobs</h3>
      </div>
      <div class="card-body">
        ${e.length===0?`
          <div class="empty-state">
            <div class="empty-icon">📭</div>
            <h3>No jobs yet</h3>
            <p>Click "Create New Job" to submit your first appraisal request.</p>
          </div>
        `:`
        <table>
          <thead>
            <tr>
              <th>RO #</th><th>Customer</th><th>Vehicle</th><th>Status</th><th>Original</th><th>Requested</th><th>Final Paid</th><th>Updated</th>
            </tr>
          </thead>
          <tbody>
            ${e.map(s=>`
              <tr data-action="view-job" data-jobid="${s.id}">
                <td style="font-weight:600;color:var(--primary-600)">${s.roNumber}</td>
                <td>${s.customer.name}</td>
                <td>${s.vehicle.year} ${s.vehicle.make} ${s.vehicle.model}</td>
                <td><span class="badge-status ${h[s.status]}">${s.status}</span></td>
                <td>$${s.billing.originalAmt.toLocaleString()}</td>
                <td>$${s.billing.requestedAmt.toLocaleString()}</td>
                <td>${s.billing.finalPaidAmt>0?"$"+s.billing.finalPaidAmt.toLocaleString():"—"}</td>
                <td style="color:var(--gray-400)">${s.updatedAt}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
        `}
      </div>
    </div>`;return m("Shop Portal",n,"shop")}function F(){var s;const t=((s=l.currentUser)==null?void 0:s.name)||"",e=l.jobs.filter(a=>a.assignedTo===t),n=e.filter(a=>!["Paid/Closed","Invoiced"].includes(a.status)),i=`
    <div style="margin-bottom:24px">
      <p style="color:var(--gray-500);font-size:.85rem">Welcome back, <strong>${t}</strong> — You have <strong>${n.length}</strong> active assignments.</p>
    </div>

    <div class="stats-grid" style="grid-template-columns: repeat(3, 1fr);">
      <div class="stat-card blue">
        <div class="stat-icon">📂</div>
        <div class="stat-value">${e.length}</div>
        <div class="stat-label">Total Assigned</div>
      </div>
      <div class="stat-card amber">
        <div class="stat-icon">⚙️</div>
        <div class="stat-value">${n.length}</div>
        <div class="stat-label">Active</div>
      </div>
      <div class="stat-card green">
        <div class="stat-icon">✅</div>
        <div class="stat-value">${e.filter(a=>["Paid/Closed","Invoiced"].includes(a.status)).length}</div>
        <div class="stat-label">Completed</div>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <h3>Assigned Files</h3>
      </div>
      <div class="card-body">
        ${e.length===0?`
          <div class="empty-state">
            <div class="empty-icon">📭</div>
            <h3>No assignments yet</h3>
            <p>You'll see assigned files here once an admin assigns work to you.</p>
          </div>
        `:`
        <table>
          <thead>
            <tr><th>RO #</th><th>Customer</th><th>Vehicle</th><th>Shop</th><th>Status</th><th>Original</th><th>Requested</th><th>Actions</th></tr>
          </thead>
          <tbody>
            ${e.map(a=>{const c=[];return a.status==="Assigned"&&c.push("In Progress"),a.status==="In Progress"&&c.push("Waiting Shop Supplement"),a.status==="Waiting Shop Supplement"&&c.push("Billing Ready"),`
              <tr>
                <td style="font-weight:600;color:var(--primary-600);cursor:pointer" data-action="view-job" data-jobid="${a.id}">${a.roNumber}</td>
                <td>${a.customer.name}</td>
                <td>${a.vehicle.year} ${a.vehicle.make} ${a.vehicle.model}</td>
                <td>${a.shop}</td>
                <td><span class="badge-status ${h[a.status]}">${a.status}</span></td>
                <td>$${a.billing.originalAmt.toLocaleString()}</td>
                <td>$${a.billing.requestedAmt.toLocaleString()}</td>
                <td style="display:flex;gap:6px;flex-wrap:wrap">
                  ${c.map(p=>`<button class="btn btn-sm btn-primary" style="width:auto" data-action="update-status" data-jobid="${a.id}" data-status="${p}">${p==="In Progress"?"▶ Start":p==="Waiting Shop Supplement"?"📤 Submit":"✅ Complete"}</button>`).join("")}
                  <button class="btn btn-sm btn-secondary" data-action="add-note" data-jobid="${a.id}">📝 Note</button>
                  <button class="btn btn-sm btn-secondary" data-action="view-job" data-jobid="${a.id}">👁 View</button>
                </td>
              </tr>`}).join("")}
          </tbody>
        </table>
        `}
      </div>
    </div>`;return m("Appraiser Portal",i,"appraiser")}function _(){var p,o;const t=l.jobs.find(d=>d.id===l.currentJobId);if(!t)return m("Not Found",'<div class="empty-state"><h3>Job not found</h3></div>',((p=l.currentUser)==null?void 0:p.role)||"admin");const e=((o=l.currentUser)==null?void 0:o.role)||"admin",n=t.billing.finalPaidAmt-t.billing.originalAmt,i=f.indexOf(t.status),s=Math.round((i+1)/f.length*100),c=`
    <div style="margin-bottom:20px">
      <button class="btn btn-secondary btn-sm" data-action="navigate" data-page="${e==="admin"?"admin-dashboard":e==="shop"?"shop-portal":"appraiser-portal"}">← Back</button>
    </div>

    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px">
      <div>
        <h2 style="font-size:1.4rem;font-weight:800;margin-bottom:4px">${t.roNumber}</h2>
        <span class="badge-status ${h[t.status]}" style="font-size:.82rem;padding:5px 14px">${t.status}</span>
      </div>
      <div style="display:flex;gap:8px">
        ${e==="admin"&&t.status==="Intake"?`<button class="btn btn-primary" style="width:auto" data-action="assign-job" data-jobid="${t.id}">📌 Assign</button>`:""}
        ${e==="admin"&&t.status==="Billing Ready"?`<button class="btn btn-success" data-action="generate-invoice" data-jobid="${t.id}">📄 Generate Invoice</button>`:""}
        ${e==="admin"&&t.status==="Invoiced"?`<button class="btn btn-success" data-action="mark-paid" data-jobid="${t.id}">✅ Mark Paid</button>`:""}
        <button class="btn btn-secondary" data-action="add-note" data-jobid="${t.id}">📝 Add Note</button>
      </div>
    </div>

    <!-- Progress -->
    <div class="card" style="margin-bottom:20px">
      <div class="card-body padded">
        <div style="display:flex;justify-content:space-between;margin-bottom:8px">
          <span style="font-size:.78rem;font-weight:600;color:var(--gray-500)">Progress</span>
          <span style="font-size:.78rem;font-weight:700;color:var(--primary-600)">${s}%</span>
        </div>
        <div class="progress-bar"><div class="fill" style="width:${s}%"></div></div>
        <div style="display:flex;justify-content:space-between;margin-top:10px">
          ${f.map((d,u)=>`<span style="font-size:.62rem;color:${u<=i?"var(--primary-600)":"var(--gray-400)"};font-weight:${u<=i?"700":"400"}">${d}</span>`).join("")}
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
            <div class="detail-row"><span class="label">Name</span><span class="value">${t.customer.name}</span></div>
            <div class="detail-row"><span class="label">Phone</span><span class="value">${t.customer.phone}</span></div>
            <div class="detail-row"><span class="label">Email</span><span class="value">${t.customer.email}</span></div>
          </div>
        </div>

        <!-- Vehicle -->
        <div class="card" style="margin-bottom:20px">
          <div class="card-header"><h3>🚗 Vehicle Details</h3></div>
          <div class="card-body padded">
            <div class="detail-row"><span class="label">Vehicle</span><span class="value">${t.vehicle.year} ${t.vehicle.make} ${t.vehicle.model}</span></div>
            <div class="detail-row"><span class="label">Color</span><span class="value">${t.vehicle.color}</span></div>
            <div class="detail-row"><span class="label">VIN</span><span class="value" style="font-size:.75rem;font-family:monospace">${t.vehicle.vin}</span></div>
            <div class="detail-row"><span class="label">Plate</span><span class="value">${t.vehicle.plate}</span></div>
          </div>
        </div>

        <!-- Insurance -->
        <div class="card" style="margin-bottom:20px">
          <div class="card-header"><h3>🛡️ Insurance / Claim</h3></div>
          <div class="card-body padded">
            <div class="detail-row"><span class="label">Company</span><span class="value">${t.insurance.company}</span></div>
            <div class="detail-row"><span class="label">Claim #</span><span class="value">${t.insurance.claimNumber}</span></div>
            <div class="detail-row"><span class="label">Adjuster</span><span class="value">${t.insurance.adjuster}</span></div>
            <div class="detail-row"><span class="label">Deductible</span><span class="value">$${t.insurance.deductible}</span></div>
          </div>
        </div>
      </div>

      <!-- Right Column -->
      <div>
        <!-- Billing -->
        <div class="card" style="margin-bottom:20px">
          <div class="card-header"><h3>💰 Billing</h3></div>
          <div class="card-body padded">
            <div class="detail-row"><span class="label">Original Amount</span><span class="value">$${t.billing.originalAmt.toLocaleString()}</span></div>
            <div class="detail-row"><span class="label">Requested Amount</span><span class="value" style="color:var(--primary-600)">$${t.billing.requestedAmt.toLocaleString()}</span></div>
            <div class="detail-row"><span class="label">Final Paid</span><span class="value" style="color:${t.billing.finalPaidAmt>0?"var(--green-500)":"var(--gray-400)"}">${t.billing.finalPaidAmt>0?"$"+t.billing.finalPaidAmt.toLocaleString():"Pending"}</span></div>
            <div class="detail-row"><span class="label">Difference</span><span class="value" style="font-weight:800;color:${n>0?"var(--green-500)":"var(--gray-400)"}">+$${Math.max(0,n).toLocaleString()}</span></div>
            <div class="detail-row"><span class="label">Commission (30%)</span><span class="value">$${t.billing.commission.toLocaleString()}</span></div>
            <div class="detail-row"><span class="label">Invoice Status</span><span class="value">${t.billing.invoiceStatus}</span></div>
          </div>
        </div>

        <!-- Files -->
        <div class="card" style="margin-bottom:20px">
          <div class="card-header"><h3>📎 Files & Documents</h3></div>
          <div class="card-body padded">
            <div class="file-list">
              ${t.files.map(d=>`
                <div class="file-item">
                  <span class="file-icon">${d.type==="appraisal"?"📄":d.type==="supplement"?"📑":d.type==="final"?"📋":"🧾"}</span>
                  <span class="file-name">${d.name}</span>
                  <span class="file-size">${d.size}</span>
                </div>
              `).join("")}
            </div>
            <div style="margin-top:12px">
              <h4 style="font-size:.78rem;color:var(--gray-500);margin-bottom:8px">📷 Photos</h4>
              <div class="file-list">
                ${t.photos.map(d=>`
                  <div class="file-item">
                    <span class="file-icon">🖼️</span>
                    <span class="file-name">${d.name}</span>
                    <span class="file-size">${d.size}</span>
                  </div>
                `).join("")}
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
              ${t.notes.map(d=>`
                <div class="note-item">
                  <div class="note-meta">${d.author} — ${d.date}</div>
                  <div class="note-text">${d.text}</div>
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      </div>
    </div>`;return m(`Job ${t.roNumber}`,c,e)}function J(){const e=l.jobs.filter(o=>["Billing Ready","Invoiced","Paid/Closed"].includes(o.status)),n=e.reduce((o,d)=>o+d.billing.originalAmt,0),i=e.reduce((o,d)=>o+d.billing.requestedAmt,0),s=e.reduce((o,d)=>o+d.billing.finalPaidAmt,0),a=e.reduce((o,d)=>o+d.billing.commission,0),c=s-n,p=`
    <div class="billing-summary" style="grid-template-columns: repeat(5, 1fr);">
      <div class="billing-item">
        <div class="amount">$${n.toLocaleString()}</div>
        <div class="label">Original Total</div>
      </div>
      <div class="billing-item">
        <div class="amount" style="color:var(--primary-600)">$${i.toLocaleString()}</div>
        <div class="label">Requested Total</div>
      </div>
      <div class="billing-item">
        <div class="amount" style="color:var(--green-500)">$${s.toLocaleString()}</div>
        <div class="label">Total Paid</div>
      </div>
      <div class="billing-item">
        <div class="amount" style="color:var(--amber-500)">+$${Math.max(0,c).toLocaleString()}</div>
        <div class="label">Difference</div>
      </div>
      <div class="billing-item">
        <div class="amount" style="color:var(--purple-500)">$${a.toLocaleString()}</div>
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
            ${e.map(o=>{const d=o.billing.finalPaidAmt-o.billing.originalAmt;return`
              <tr data-action="view-job" data-jobid="${o.id}">
                <td style="font-weight:600;color:var(--primary-600)">${o.roNumber}</td>
                <td>${o.customer.name}</td>
                <td>${o.shop}</td>
                <td>$${o.billing.originalAmt.toLocaleString()}</td>
                <td style="color:var(--primary-600)">$${o.billing.requestedAmt.toLocaleString()}</td>
                <td style="color:var(--green-500);font-weight:600">${o.billing.finalPaidAmt>0?"$"+o.billing.finalPaidAmt.toLocaleString():"—"}</td>
                <td style="color:${d>0?"var(--green-500)":"var(--gray-400)"};font-weight:600">+$${Math.max(0,d).toLocaleString()}</td>
                <td style="color:var(--purple-500);font-weight:600">$${o.billing.commission.toLocaleString()}</td>
                <td><span class="badge-status ${o.billing.invoiceStatus==="Paid"?"paid":o.billing.invoiceStatus==="Invoiced"?"invoiced":"billing-ready"}">${o.billing.invoiceStatus}</span></td>
                <td>
                  ${o.status==="Billing Ready"?`<button class="btn btn-sm btn-success" data-action="generate-invoice" data-jobid="${o.id}" onclick="event.stopPropagation()">Invoice</button>`:""}
                  ${o.status==="Invoiced"?`<button class="btn btn-sm btn-success" data-action="mark-paid" data-jobid="${o.id}" onclick="event.stopPropagation()">Mark Paid</button>`:""}
                  ${o.status==="Paid/Closed"?'<span style="color:var(--green-500);font-size:.8rem">✅ Done</span>':""}
                </td>
              </tr>`}).join("")}
          </tbody>
        </table>
        ${e.length===0?'<div class="empty-state"><div class="empty-icon">💰</div><h3>No billing items</h3><p>Jobs will appear here when they reach "Billing Ready" status.</p></div>':""}
      </div>
    </div>`;return m("Billing",p,"admin")}function D(){const t=`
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
              ${M.map(e=>`
                <tr>
                  <td style="font-weight:600">${e.name}</td>
                  <td>${e.email}</td>
                  <td>${e.phone}</td>
                  <td><span class="badge-status ${e.status==="active"?"billing-ready":"waiting"}">${e.status==="active"?"Active":"Pending Approval"}</span></td>
                  <td>${e.jobCount}</td>
                  <td>
                    ${e.status==="pending"?'<button class="btn btn-sm btn-success">Approve</button>':'<button class="btn btn-sm btn-secondary">View</button>'}
                  </td>
                </tr>
              `).join("")}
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
              ${N.map(e=>`
                <tr>
                  <td style="font-weight:600">${e.name}</td>
                  <td>${e.email}</td>
                  <td>${e.phone}</td>
                  <td><span class="badge-status ${e.status==="approved"?"billing-ready":"waiting"}">${e.status==="approved"?"Approved":"Pending Approval"}</span></td>
                  <td>${e.jobCount}</td>
                  <td>
                    ${e.status==="pending"?'<button class="btn btn-sm btn-success">Approve</button> <button class="btn btn-sm btn-danger">Reject</button>':'<button class="btn btn-sm btn-secondary">View</button>'}
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </div>`;return m("Account Management",t,"admin")}const l={currentUser:null,currentPage:"login",currentJobId:null,notifPanelOpen:!1,jobs:T,notifications:[...E]};function b(t,e={}){l.currentPage=t,e.jobId&&(l.currentJobId=e.jobId),v()}function g(t,e="success"){let n=document.querySelector(".toast-container");n||(n=document.createElement("div"),n.className="toast-container",document.body.appendChild(n));const i=document.createElement("div");i.className=`toast ${e}`,i.textContent=t,n.appendChild(i),setTimeout(()=>{i.style.opacity="0",i.style.transform="translateX(30px)",setTimeout(()=>i.remove(),300)},3e3)}function v(){const t=document.getElementById("app");switch(l.currentPage){case"login":t.innerHTML=B();break;case"admin-dashboard":t.innerHTML=O();break;case"shop-portal":t.innerHTML=z();break;case"appraiser-portal":t.innerHTML=F();break;case"job-detail":t.innerHTML=_();break;case"billing":t.innerHTML=J();break;case"accounts":t.innerHTML=D();break;default:t.innerHTML=B()}q()}function q(){document.removeEventListener("click",x),document.addEventListener("click",x)}function x(t){var s;const e=t.target.closest("[data-action]");if(!e)return;const n=e.dataset.action,i={...e.dataset};switch(n){case"login":W(i.role);break;case"logout":l.currentUser=null,b("login");break;case"select-role":U(e);break;case"navigate":b(i.page,i);break;case"view-job":b("job-detail",{jobId:parseInt(i.jobid)});break;case"toggle-notif":H();break;case"close-notif":l.notifPanelOpen=!1,v();break;case"open-new-job-modal":V();break;case"submit-new-job":G();break;case"close-modal":y();break;case"assign-job":Y(parseInt(i.jobid));break;case"confirm-assign":K(i);break;case"update-status":X(parseInt(i.jobid),i.status);break;case"add-note":Z(parseInt(i.jobid));break;case"submit-note":Q(parseInt(i.jobid));break;case"generate-invoice":tt(parseInt(i.jobid));break;case"mark-paid":et(parseInt(i.jobid));break;case"upload-click":(s=document.getElementById(i.inputid))==null||s.click();break}}function U(t){document.querySelectorAll(".role-btn").forEach(e=>e.classList.remove("active")),t.closest(".role-btn").classList.add("active")}function W(t){const e=document.querySelector(".role-btn.active"),n=t||(e?e.dataset.role:"admin");l.currentUser=j[n],n==="admin"?b("admin-dashboard"):n==="shop"?b("shop-portal"):n==="appraiser"&&b("appraiser-portal")}function H(){l.notifPanelOpen=!l.notifPanelOpen;const t=document.querySelector(".notif-panel");t?t.classList.toggle("open",l.notifPanelOpen):v()}function V(){const t=document.createElement("div");t.className="modal-overlay",t.id="modal-overlay",t.innerHTML=`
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
    </div>`,document.body.appendChild(t)}function G(){var n,i,s,a,c,p,o,d,u,r,$,A,S,P,w,k,I,C;const t=R(),e={id:t,roNumber:`RO-2026-${t}`,status:"Intake",customer:{name:((n=document.getElementById("cust-name"))==null?void 0:n.value)||"New Customer",phone:((i=document.getElementById("cust-phone"))==null?void 0:i.value)||"",email:((s=document.getElementById("cust-email"))==null?void 0:s.value)||""},vehicle:{year:parseInt((a=document.getElementById("veh-year"))==null?void 0:a.value)||2025,make:((c=document.getElementById("veh-make"))==null?void 0:c.value)||"",model:((p=document.getElementById("veh-model"))==null?void 0:p.value)||"",color:((o=document.getElementById("veh-color"))==null?void 0:o.value)||"",vin:((d=document.getElementById("veh-vin"))==null?void 0:d.value)||"",plate:((u=document.getElementById("veh-plate"))==null?void 0:u.value)||""},insurance:{company:((r=document.getElementById("ins-company"))==null?void 0:r.value)||"",claimNumber:(($=document.getElementById("ins-claim"))==null?void 0:$.value)||"",adjuster:((A=document.getElementById("ins-adjuster"))==null?void 0:A.value)||"",adjusterPhone:"",deductible:parseInt((S=document.getElementById("ins-deductible"))==null?void 0:S.value)||0},shop:((P=l.currentUser)==null?void 0:P.role)==="shop"?l.currentUser.name:"Tony's Auto Body",assignedTo:null,billing:{originalAmt:parseFloat((w=document.getElementById("billing-original"))==null?void 0:w.value)||0,requestedAmt:parseFloat((k=document.getElementById("billing-requested"))==null?void 0:k.value)||0,finalPaidAmt:0,commission:0,invoiceStatus:"Pending"},files:[{name:`Original_Appraisal_${t}.pdf`,type:"appraisal",size:"2.0 MB",date:new Date().toISOString().split("T")[0]}],photos:[{name:"damage_photo.jpg",size:"1.2 MB",date:new Date().toISOString().split("T")[0]}],notes:[{author:((I=l.currentUser)==null?void 0:I.name)||"Shop",date:new Date().toLocaleString(),text:((C=document.getElementById("job-notes"))==null?void 0:C.value)||"New job submitted."}],createdAt:new Date().toISOString().split("T")[0],updatedAt:new Date().toISOString().split("T")[0]};l.jobs.unshift(e),l.notifications.unshift({id:"n"+Date.now(),title:"New job submitted",body:`${e.shop} submitted ${e.roNumber}`,time:"Just now",read:!1,type:"new-job"}),y(),g(`Job ${e.roNumber} created successfully!`),v()}function Y(t){const e=l.jobs.find(i=>i.id===t);if(!e)return;const n=document.createElement("div");n.className="modal-overlay",n.id="modal-overlay",n.innerHTML=`
    <div class="modal" style="width:420px">
      <div class="modal-header">
        <h2>📌 Assign ${e.roNumber}</h2>
        <button class="btn btn-icon btn-secondary" data-action="close-modal">✕</button>
      </div>
      <div class="modal-body">
        <p style="margin-bottom:16px;color:var(--gray-500);font-size:.85rem">Choose who will work this file:</p>
        <div style="display:flex;flex-direction:column;gap:8px">
          <button class="btn btn-secondary" style="justify-content:flex-start" data-action="confirm-assign" data-jobid="${t}" data-assignee="Mike Reynolds">
            👨‍💼 Work it myself (Mike Reynolds)
          </button>
          ${M.filter(i=>i.status==="active").map(i=>`
            <button class="btn btn-secondary" style="justify-content:flex-start" data-action="confirm-assign" data-jobid="${t}" data-assignee="${i.name}">
              👤 ${i.name} (${i.jobCount} active jobs)
            </button>
          `).join("")}
        </div>
      </div>
    </div>`,document.body.appendChild(n)}function K(t){const e=l.jobs.find(n=>n.id===parseInt(t.jobid));e&&(e.assignedTo=t.assignee,e.status="Assigned",e.notes.push({author:"Mike Reynolds",date:new Date().toLocaleString(),text:`Assigned to ${t.assignee}.`}),y(),g(`Job assigned to ${t.assignee}`),v())}function X(t,e){var i;const n=l.jobs.find(s=>s.id===t);if(n){if(n.status=e,n.updatedAt=new Date().toISOString().split("T")[0],n.notes.push({author:((i=l.currentUser)==null?void 0:i.name)||"System",date:new Date().toLocaleString(),text:`Status changed to "${e}".`}),e==="Billing Ready"){const s=n.billing.requestedAmt-n.billing.originalAmt;n.billing.finalPaidAmt=n.billing.requestedAmt*.92,n.billing.commission=s*.3,l.notifications.unshift({id:"n"+Date.now(),title:"Billing ready",body:`${n.roNumber} is ready for invoicing`,time:"Just now",read:!1,type:"billing"})}g(`Status updated to "${e}"`),v()}}function Z(t){const e=document.createElement("div");e.className="modal-overlay",e.id="modal-overlay",e.innerHTML=`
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
        <button class="btn btn-primary" style="width:auto" data-action="submit-note" data-jobid="${t}">Add Note</button>
      </div>
    </div>`,document.body.appendChild(e)}function Q(t){var i,s;const e=(i=document.getElementById("new-note-text"))==null?void 0:i.value;if(!e)return;const n=l.jobs.find(a=>a.id===t);n&&(n.notes.push({author:((s=l.currentUser)==null?void 0:s.name)||"Unknown",date:new Date().toLocaleString(),text:e}),y(),g("Note added"),v())}function tt(t){const e=l.jobs.find(n=>n.id===t);e&&(e.status="Invoiced",e.billing.invoiceStatus="Invoiced",e.files.push({name:`Invoice_${t}.pdf`,type:"invoice",size:"0.5 MB",date:new Date().toISOString().split("T")[0]}),e.notes.push({author:"Mike Reynolds",date:new Date().toLocaleString(),text:`Invoice #INV-${t} generated and sent.`}),g("Invoice generated!"),v())}function et(t){const e=l.jobs.find(n=>n.id===t);e&&(e.status="Paid/Closed",e.billing.invoiceStatus="Paid",e.notes.push({author:"Mike Reynolds",date:new Date().toLocaleString(),text:"Payment received. File closed."}),g("Payment recorded. File closed."),v())}function y(){var t;(t=document.getElementById("modal-overlay"))==null||t.remove()}v();
