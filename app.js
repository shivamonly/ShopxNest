// ════════════════════════════════════════
// ShopNest — Static Data & App Logic
// ════════════════════════════════════════

// ── DATA ──
const DATA = {
  customers: [
    {id:1,first:'Arjun',last:'Mehta',email:'arjun.mehta@email.com',phone:'98765 43210',city:'New Delhi',country:'India',dob:'1990-04-15',gender:'Male',points:1250,status:'Active',color:'#1E3932',joined:'2024-01-05'},
    {id:2,first:'Priya',last:'Sharma',email:'priya.sharma@email.com',phone:'98765 43211',city:'New Delhi',country:'India',dob:'1993-08-22',gender:'Female',points:3400,status:'Active',color:'#00A862',joined:'2024-01-12'},
    {id:3,first:'Rahul',last:'Gupta',email:'rahul.gupta@email.com',phone:'98765 43212',city:'Mumbai',country:'India',dob:'1988-01-10',gender:'Male',points:870,status:'Active',color:'#2980B9',joined:'2024-01-18'},
    {id:4,first:'Ananya',last:'Singh',email:'ananya.singh@email.com',phone:'98765 43213',city:'Bengaluru',country:'India',dob:'1995-12-03',gender:'Female',points:5200,status:'Active',color:'#8E44AD',joined:'2024-01-22'},
    {id:5,first:'Vikram',last:'Patel',email:'vikram.patel@email.com',phone:'98765 43214',city:'Ahmedabad',country:'India',dob:'1985-06-18',gender:'Male',points:320,status:'Inactive',color:'#CBA258',joined:'2024-02-01'},
    {id:6,first:'Sneha',last:'Reddy',email:'sneha.reddy@email.com',phone:'98765 43215',city:'Hyderabad',country:'India',dob:'1992-03-27',gender:'Female',points:1780,status:'Active',color:'#E74C3C',joined:'2024-02-08'},
    {id:7,first:'Karthik',last:'Nair',email:'karthik.nair@email.com',phone:'98765 43216',city:'Kochi',country:'India',dob:'1991-09-14',gender:'Male',points:2100,status:'Active',color:'#16A085',joined:'2024-02-14'},
    {id:8,first:'Deepika',last:'Joshi',email:'deepika.joshi@email.com',phone:'98765 43217',city:'Pune',country:'India',dob:'1994-11-30',gender:'Female',points:640,status:'Active',color:'#D35400',joined:'2024-02-20'},
    {id:9,first:'Aarav',last:'Kumar',email:'aarav.kumar@email.com',phone:'98765 43218',city:'Chennai',country:'India',dob:'1989-07-05',gender:'Male',points:4300,status:'Active',color:'#1A5276',joined:'2024-03-01'},
    {id:10,first:'Ishaan',last:'Verma',email:'ishaan.verma@email.com',phone:'98765 43219',city:'Lucknow',country:'India',dob:'1997-02-20',gender:'Male',points:150,status:'Suspended',color:'#6D4C41',joined:'2024-03-10'},
  ],
  products: [
    {id:1,name:'Wireless Noise-Cancelling Headphones',desc:'Premium over-ear headphones with 40hr battery, ANC, and Hi-Res audio certification.',cat:'Electronics',price:8999,stock:45,emoji:'🎧',rating:4.7,reviews:328,featured:true},
    {id:2,name:'Mechanical Gaming Keyboard',desc:'TKL layout with Cherry MX switches, per-key RGB, and aluminium body. Built for esports.',cat:'Electronics',price:6499,stock:30,emoji:'⌨️',rating:4.5,reviews:214,featured:true},
    {id:3,name:'4K Ultra HD Smart TV 55"',desc:'OLED display, Dolby Vision, Android TV, with hands-free Google Assistant.',cat:'Electronics',price:54999,stock:12,emoji:'📺',rating:4.8,reviews:512,featured:true},
    {id:4,name:'Ergonomic Office Chair',desc:'Lumbar support, breathable mesh, adjustable armrests — your back will thank you.',cat:'Furniture',price:9799,stock:20,emoji:'🪑',rating:4.4,reviews:189,featured:false},
    {id:5,name:'Standing Desk (Electric)',desc:'Height-adjustable motorised desk, dual motor, memory presets, anti-collision tech.',cat:'Furniture',price:23999,stock:8,emoji:'🖥️',rating:4.6,reviews:97,featured:true},
    {id:6,name:'Premium Yoga Mat',desc:'6mm thick, eco-friendly TPE, anti-slip surface, includes carrying strap.',cat:'Fitness',price:799,stock:90,emoji:'🧘',rating:4.3,reviews:402,featured:false},
    {id:7,name:'Smart Fitness Tracker',desc:'Heart rate, SpO2, GPS, sleep tracking. IP68 waterproof. 10-day battery.',cat:'Fitness',price:3499,stock:60,emoji:'⌚',rating:4.6,reviews:631,featured:true},
    {id:8,name:'Insulated Steel Bottle 1L',desc:'Keeps cold 24hr / hot 12hr. BPA-free, leakproof lid, powder-coat finish.',cat:'Kitchen',price:699,stock:120,emoji:'🍶',rating:4.5,reviews:877,featured:false},
    {id:9,name:'Espresso Coffee Machine',desc:'Semi-automatic, 15-bar pump, built-in milk frother, 1.5L removable tank.',cat:'Kitchen',price:7299,stock:25,emoji:'☕',rating:4.7,reviews:263,featured:true},
    {id:10,name:'Leather Messenger Bag',desc:'Full-grain leather, fits 15" laptop, antique brass hardware, 3 compartments.',cat:'Accessories',price:4599,stock:35,emoji:'👜',rating:4.5,reviews:145,featured:false},
    {id:11,name:'Wireless Charging Pad 15W',desc:'Qi-certified, 15W fast charge, compatible with iPhone and Android, LED indicator.',cat:'Electronics',price:899,stock:80,emoji:'🔌',rating:4.2,reviews:391,featured:false},
    {id:12,name:'Scented Soy Candle Set',desc:'Hand-poured soy wax, 40hr burn each. Vanilla, Sandalwood & Lavender.',cat:'Home Decor',price:799,stock:55,emoji:'🕯️',rating:4.8,reviews:724,featured:false},
    {id:13,name:'Smart Security Camera',desc:'2K resolution, colour night vision, two-way audio, AI motion detection.',cat:'Electronics',price:3299,stock:40,emoji:'📷',rating:4.4,reviews:189,featured:false},
    {id:14,name:'Noise-Isolating Earbuds',desc:'True wireless, 8hr + 24hr case battery, IPX5, touch controls, ambient mode.',cat:'Electronics',price:2799,stock:70,emoji:'🎵',rating:4.5,reviews:543,featured:true},
    {id:15,name:'Chef Knife Set 5-piece',desc:'German high-carbon stainless steel, full-tang, triple riveted pakkawood handles.',cat:'Kitchen',price:3999,stock:18,emoji:'🔪',rating:4.9,reviews:88,featured:false},
  ],
  payments: [
    {id:'ORD-2025-0001',cid:1,pid:1,qty:1,unit:8999,disc:5,tax:18,total:9983.07,method:'Credit Card',status:'Completed',txn:'TXN2025CC001234',date:'2025-01-05'},
    {id:'ORD-2025-0002',cid:2,pid:9,qty:1,unit:7299,disc:0,tax:18,total:8612.82,method:'UPI',status:'Completed',txn:'TXN2025UPI002345',date:'2025-01-12'},
    {id:'ORD-2025-0003',cid:3,pid:7,qty:2,unit:3499,disc:10,tax:18,total:7387.29,method:'Debit Card',status:'Completed',txn:'TXN2025DC003456',date:'2025-01-18'},
    {id:'ORD-2025-0004',cid:4,pid:3,qty:1,unit:54999,disc:8,tax:18,total:59506.92,method:'Net Banking',status:'Completed',txn:'TXN2025NB004567',date:'2025-01-22'},
    {id:'ORD-2025-0005',cid:5,pid:4,qty:1,unit:9799,disc:0,tax:18,total:11562.82,method:'Credit Card',status:'Pending',txn:'TXN2025CC005678',date:'2025-02-01'},
    {id:'ORD-2025-0006',cid:6,pid:5,qty:1,unit:23999,disc:5,tax:18,total:26855.82,method:'Wallet',status:'Completed',txn:'TXN2025WL006789',date:'2025-02-08'},
    {id:'ORD-2025-0007',cid:7,pid:10,qty:2,unit:4599,disc:0,tax:18,total:10852.44,method:'UPI',status:'Completed',txn:'TXN2025UPI007890',date:'2025-02-14'},
    {id:'ORD-2025-0008',cid:8,pid:2,qty:1,unit:6499,disc:12,tax:18,total:6790.56,method:'Credit Card',status:'Completed',txn:'TXN2025CC008901',date:'2025-02-20'},
    {id:'ORD-2025-0009',cid:9,pid:6,qty:3,unit:799,disc:0,tax:18,total:2829.06,method:'Cash on Delivery',status:'Completed',txn:'TXN2025CD009012',date:'2025-03-01'},
    {id:'ORD-2025-0010',cid:10,pid:14,qty:1,unit:2799,disc:5,tax:18,total:3130.14,method:'UPI',status:'Completed',txn:'TXN2025UPI010123',date:'2025-03-10'},
    {id:'ORD-2025-0011',cid:1,pid:11,qty:2,unit:899,disc:0,tax:18,total:2121.64,method:'Wallet',status:'Completed',txn:'TXN2025WL011234',date:'2025-03-15'},
    {id:'ORD-2025-0012',cid:2,pid:8,qty:3,unit:699,disc:0,tax:18,total:2477.46,method:'UPI',status:'Completed',txn:'TXN2025UPI012345',date:'2025-03-22'},
    {id:'ORD-2025-0013',cid:3,pid:13,qty:1,unit:3299,disc:10,tax:18,total:3508.14,method:'Debit Card',status:'Refunded',txn:'TXN2025DC013456',date:'2025-04-02'},
    {id:'ORD-2025-0014',cid:4,pid:15,qty:1,unit:3999,disc:0,tax:18,total:4718.82,method:'Net Banking',status:'Completed',txn:'TXN2025NB014567',date:'2025-04-10'},
    {id:'ORD-2025-0015',cid:5,pid:12,qty:2,unit:799,disc:5,tax:18,total:1789.02,method:'Credit Card',status:'Failed',txn:'TXN2025CC015678',date:'2025-04-15'},
  ],
  messages: [
    {id:1,name:'Rohan Das',email:'rohan@email.com',subject:'Order Status Enquiry',msg:'Hi, I placed an order last week but have not received any tracking info yet. Could you please update me?',read:false,date:'2025-04-14'},
    {id:2,name:'Meera Iyer',email:'meera@email.com',subject:'Return Request',msg:'The yoga mat I ordered has a manufacturing defect. I would like to initiate a return and get a replacement.',read:true,date:'2025-04-12'},
    {id:3,name:'Sameer Khan',email:'sameer@email.com',subject:'Bulk Order Query',msg:'We are looking to place a bulk order of 50+ units of the ergonomic chairs for our office. Could you share pricing?',read:false,date:'2025-04-10'},
  ]
};

// ── HELPERS ──
const money = n => '₹' + Number(n).toLocaleString('en-IN', {minimumFractionDigits:2, maximumFractionDigits:2});
const initials = (f, l) => (f[0]+l[0]).toUpperCase();
const fDate = s => new Date(s).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'});
const badge = s => {
  const m={Active:'success',Completed:'success',Inactive:'warn',Pending:'warn',Suspended:'danger',Failed:'danger',Refunded:'info'};
  return `<span class="badge badge-${m[s]||'muted'}">${s}</span>`;
};
const avatar = (c, size='') => `<div class="avatar${size?' avatar-'+size:''}" style="background:${c.color}">${initials(c.first,c.last)}</div>`;
const getCustomer = id => DATA.customers.find(c=>c.id===id);
const getProduct  = id => DATA.products.find(p=>p.id===id);

// ── TOAST ──
function toast(msg, type='success') {
  const wrap = document.querySelector('.toast-wrap') || (() => { const d=document.createElement('div'); d.className='toast-wrap'; document.body.appendChild(d); return d; })();
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.innerHTML = `<span>${type==='success'?'✓':'✕'}</span> ${msg}`;
  wrap.appendChild(el);
  requestAnimationFrame(() => { el.classList.add('show'); });
  setTimeout(() => { el.classList.remove('show'); setTimeout(()=>el.remove(), 400); }, 3000);
}

// ── NAV TOGGLE ──
function initNav() {
  const toggle = document.getElementById('navToggle');
  const links  = document.getElementById('navLinks');
  if (!toggle || !links) return;
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  document.addEventListener('click', e => {
    if (!toggle.contains(e.target) && !links.contains(e.target)) {
      links.classList.remove('open'); toggle.classList.remove('open'); document.body.style.overflow='';
    }
  });
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    links.classList.remove('open'); toggle.classList.remove('open'); document.body.style.overflow='';
  }));
}

// ── BAR CHART ANIMATE ──
function initBars() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.style.width = e.target.dataset.w; io.unobserve(e.target); }});
  }, {threshold:.2});
  document.querySelectorAll('.bar-fill[data-w]').forEach(b => { b.style.width='0%'; io.observe(b); });
}

// ── COUNT-UP ──
function countUp(el, target) {
  const dur=900, start=performance.now(), isFloat=target%1!==0;
  const step = ts => {
    const p=Math.min((ts-start)/dur,1), ease=1-Math.pow(1-p,3), v=target*ease;
    el.textContent = (isFloat?v.toFixed(2):Math.round(v)).toLocaleString('en-IN');
    if(p<1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
function initCountUp() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if(e.isIntersecting){ countUp(e.target, parseFloat(e.target.dataset.count)); io.unobserve(e.target); }});
  }, {threshold:.5});
  document.querySelectorAll('[data-count]').forEach(el => io.observe(el));
}

// ── MODAL ──
function openModal(html) {
  let ov = document.getElementById('modal-overlay');
  if (!ov) { ov=document.createElement('div'); ov.id='modal-overlay'; ov.className='modal-overlay'; document.body.appendChild(ov); }
  ov.innerHTML = `<div class="modal">${html}</div>`;
  requestAnimationFrame(() => ov.classList.add('open'));
  ov.querySelector('.modal-close')?.addEventListener('click', closeModal);
  ov.addEventListener('click', e => { if(e.target===ov) closeModal(); });
  document.addEventListener('keydown', e => { if(e.key==='Escape') closeModal(); }, {once:true});
}
function closeModal() {
  const ov = document.getElementById('modal-overlay');
  if(ov) { ov.classList.remove('open'); setTimeout(()=>ov.remove(),300); }
}

// ── PAGE ROUTER ──
document.addEventListener('DOMContentLoaded', () => {
  initNav(); initBars(); initCountUp();
  const page = document.body.dataset.page;
  if (page === 'dashboard')  renderDashboard();
  if (page === 'customers')  renderCustomers();
  if (page === 'products')   renderProducts();
  if (page === 'payments')   renderPayments();
  if (page === 'contact')    renderContact();
});

// ════════ DASHBOARD ════════
function renderDashboard() {
  const completed = DATA.payments.filter(p=>p.status==='Completed');
  const revenue   = completed.reduce((s,p)=>s+p.total,0);

  // Stats
  document.getElementById('stat-customers').textContent = DATA.customers.filter(c=>c.status==='Active').length;
  document.getElementById('stat-products').textContent  = DATA.products.length;
  document.getElementById('stat-revenue').textContent   = money(revenue);
  document.getElementById('stat-orders').textContent    = DATA.payments.length;

  // Hero pills
  document.getElementById('hero-customers').textContent = DATA.customers.filter(c=>c.status==='Active').length;
  document.getElementById('hero-revenue').textContent   = money(revenue);
  document.getElementById('hero-products').textContent  = DATA.products.length;

  // Recent customers
  const rcEl = document.getElementById('recent-customers');
  DATA.customers.slice(0,5).forEach(c => {
    rcEl.insertAdjacentHTML('beforeend',`
      <tr>
        <td><div class="avatar-row">${avatar(c)}<div><div class="avatar-name">${c.first} ${c.last}</div><div class="avatar-sub">${c.email}</div></div></div></td>
        <td class="text-sm text-muted">${c.city}</td>
        <td>${badge(c.status)}</td>
      </tr>`);
  });

  // Method chart
  const byMethod = {};
  completed.forEach(p => { byMethod[p.method] = (byMethod[p.method]||0)+p.total; });
  const sorted = Object.entries(byMethod).sort((a,b)=>b[1]-a[1]);
  const maxM   = Math.max(...sorted.map(e=>e[1]));
  const colors = ['','latte','siren','silver','latte'];
  const mcEl   = document.getElementById('method-chart');
  sorted.forEach(([method,total],i) => {
    mcEl.insertAdjacentHTML('beforeend',`
      <div class="bar-row">
        <span class="bar-lbl">${method}</span>
        <div class="bar-track"><div class="bar-fill ${colors[i]||''}" data-w="${Math.round(total/maxM*100)}%"></div></div>
        <span class="bar-val">${money(total)}</span>
      </div>`);
  });
  initBars();

  // Recent orders
  const roEl = document.getElementById('recent-orders');
  DATA.payments.slice(0,6).forEach(pay => {
    const c = getCustomer(pay.cid), p = getProduct(pay.pid);
    roEl.insertAdjacentHTML('beforeend',`
      <tr>
        <td class="td-mono">${pay.id}</td>
        <td><div class="avatar-row">${avatar(c,'sm')}<span class="text-sm no-wrap">${c.first} ${c.last}</span></div></td>
        <td class="text-sm hide-xs">${p.emoji} ${p.name.slice(0,26)}…</td>
        <td class="font-mono text-sm no-wrap"><strong>${money(pay.total)}</strong></td>
        <td class="text-xs text-muted hide-sm">${pay.method}</td>
        <td>${badge(pay.status)}</td>
        <td class="text-xs text-muted no-wrap hide-xs">${fDate(pay.date)}</td>
      </tr>`);
  });
}

// ════════ CUSTOMERS ════════
let customerPage = 1, customerSearch = '', customersPP = 8;
function renderCustomers() {
  const searchEl = document.getElementById('tableSearch');
  if (searchEl) searchEl.addEventListener('input', e => { customerSearch=e.target.value.toLowerCase(); customerPage=1; buildCustomerTable(); });
  buildCustomerTable();
}
function buildCustomerTable() {
  const filtered = DATA.customers.filter(c =>
    (c.first+' '+c.last+' '+c.email+' '+c.city).toLowerCase().includes(customerSearch)
  );
  const pages = Math.ceil(filtered.length / customersPP);
  const slice = filtered.slice((customerPage-1)*customersPP, customerPage*customersPP);
  const tbody = document.getElementById('customers-tbody');
  if (!tbody) return;
  tbody.innerHTML = '';
  if (!slice.length) {
    tbody.innerHTML=`<tr><td colspan="8"><div class="empty"><span class="empty-icon">🔍</span><h3>No customers found</h3><p>Try a different search term.</p></div></td></tr>`;
  } else {
    slice.forEach(c => {
      tbody.insertAdjacentHTML('beforeend',`
        <tr>
          <td class="td-mono">${c.id}</td>
          <td><div class="avatar-row">${avatar(c)}<div><div class="avatar-name">${c.first} ${c.last}</div><div class="avatar-sub">${c.email}</div></div></div></td>
          <td class="text-sm text-muted hide-sm">${c.phone}</td>
          <td class="text-sm text-muted hide-xs">${c.city}</td>
          <td class="font-mono text-sm hide-sm">${c.points.toLocaleString('en-IN')}</td>
          <td>${badge(c.status)}</td>
          <td class="text-xs text-muted hide-xs no-wrap">${fDate(c.joined)}</td>
          <td><div class="flex gap-2">
            <button class="btn btn-dark btn-sm" onclick="viewCustomer(${c.id})">View</button>
            <button class="btn btn-outline btn-sm" onclick="editCustomer(${c.id})">Edit</button>
          </div></td>
        </tr>`);
    });
  }
  // Pagination
  const pgEl = document.getElementById('customers-pagination');
  if (pgEl) {
    pgEl.innerHTML = '';
    if (pages > 1) {
      const info = document.createElement('span');
      info.textContent = `Showing ${Math.min((customerPage-1)*customersPP+1,filtered.length)}–${Math.min(customerPage*customersPP,filtered.length)} of ${filtered.length}`;
      pgEl.appendChild(info);
      const btns = document.createElement('div'); btns.className='page-btns';
      for (let i=1;i<=pages;i++) {
        const b=document.createElement('button'); b.className=`page-btn${i===customerPage?' active':''}`; b.textContent=i;
        b.onclick=()=>{customerPage=i;buildCustomerTable();};
        btns.appendChild(b);
      }
      pgEl.appendChild(btns);
    }
  }
}
function viewCustomer(id) {
  const c = getCustomer(id);
  const orders = DATA.payments.filter(p=>p.cid===id);
  const spent  = orders.filter(p=>p.status==='Completed').reduce((s,p)=>s+p.total,0);
  const rows   = orders.map(p => {
    const pr = getProduct(p.pid);
    return `<tr><td class="td-mono">${p.id}</td><td class="text-sm">${pr.emoji} ${pr.name.slice(0,24)}…</td><td class="text-sm">${p.qty}</td><td class="font-mono text-sm"><strong>${money(p.total)}</strong></td><td>${badge(p.status)}</td></tr>`;
  }).join('') || `<tr><td colspan="5"><div class="empty" style="padding:1.5rem"><p>No orders yet</p></div></td></tr>`;
  openModal(`
    <div class="modal-head">
      <button class="modal-close">✕</button>
      <div style="display:flex;align-items:center;gap:1rem;margin-top:.5rem">
        ${avatar(c)}
        <div><h3 style="font-size:1.5rem">${c.first} ${c.last}</h3><p style="color:rgba(255,255,255,.55);font-size:.8rem">${c.email}</p></div>
      </div>
    </div>
    <div class="modal-body">
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:1rem;text-align:center;margin-bottom:1.5rem">
        <div><div class="kpi-val">${orders.length}</div><div class="kpi-label">Orders</div></div>
        <div><div class="kpi-val" style="font-size:1rem">${money(spent)}</div><div class="kpi-label">Spent</div></div>
        <div><div class="kpi-val">${c.points.toLocaleString()}</div><div class="kpi-label">Points</div></div>
      </div>
      <div class="meta-list" style="margin-bottom:1.5rem">
        <div class="meta-row"><span class="meta-label">Phone</span><span class="meta-val">${c.phone}</span></div>
        <div class="meta-row"><span class="meta-label">City</span><span class="meta-val">${c.city}, ${c.country}</span></div>
        <div class="meta-row"><span class="meta-label">Gender</span><span class="meta-val">${c.gender}</span></div>
        <div class="meta-row"><span class="meta-label">Status</span><span class="meta-val">${badge(c.status)}</span></div>
        <div class="meta-row"><span class="meta-label">Joined</span><span class="meta-val">${fDate(c.joined)}</span></div>
      </div>
      <div style="font-family:var(--font-display);font-size:1rem;font-weight:600;margin-bottom:.75rem;color:var(--smoke)">Order History</div>
      <div style="overflow-x:auto"><table><thead><tr><th>Order</th><th>Product</th><th>Qty</th><th>Total</th><th>Status</th></tr></thead><tbody>${rows}</tbody></table></div>
    </div>`);
}
function editCustomer(id) {
  const c = getCustomer(id);
  openModal(`
    <div class="modal-head"><button class="modal-close">✕</button><h3>Edit Customer</h3><p style="color:rgba(255,255,255,.5);font-size:.8rem;margin-top:.25rem">Update details for ${c.first} ${c.last}</p></div>
    <div class="modal-body">
      <div class="form-grid">
        <div class="form-group"><label class="form-label">First Name</label><input class="form-control" id="e-fn" value="${c.first}"></div>
        <div class="form-group"><label class="form-label">Last Name</label><input class="form-control" id="e-ln" value="${c.last}"></div>
        <div class="form-group"><label class="form-label">Email</label><input class="form-control" id="e-em" type="email" value="${c.email}"></div>
        <div class="form-group"><label class="form-label">Phone</label><input class="form-control" id="e-ph" value="${c.phone}"></div>
        <div class="form-group"><label class="form-label">City</label><input class="form-control" id="e-ci" value="${c.city}"></div>
        <div class="form-group"><label class="form-label">Status</label>
          <select class="form-control" id="e-st">${['Active','Inactive','Suspended'].map(s=>`<option${s===c.status?' selected':''}>${s}</option>`).join('')}</select>
        </div>
      </div>
      <div class="form-actions">
        <button class="btn btn-primary" onclick="saveCustomer(${c.id})">Save Changes</button>
        <button class="btn btn-outline" onclick="closeModal()">Cancel</button>
      </div>
    </div>`);
}
function saveCustomer(id) {
  const c = getCustomer(id);
  c.first  = document.getElementById('e-fn').value;
  c.last   = document.getElementById('e-ln').value;
  c.email  = document.getElementById('e-em').value;
  c.phone  = document.getElementById('e-ph').value;
  c.city   = document.getElementById('e-ci').value;
  c.status = document.getElementById('e-st').value;
  closeModal();
  buildCustomerTable();
  toast('Customer updated successfully');
}
function openAddCustomer() {
  const colors=['#1E3932','#00A862','#CBA258','#2980B9','#8E44AD','#E74C3C','#16A085'];
  openModal(`
    <div class="modal-head"><button class="modal-close">✕</button><h3>New Customer</h3><p style="color:rgba(255,255,255,.5);font-size:.8rem;margin-top:.25rem">Register a new customer</p></div>
    <div class="modal-body">
      <div class="form-grid">
        <div class="form-group"><label class="form-label">First Name *</label><input class="form-control" id="a-fn" placeholder="Arjun"></div>
        <div class="form-group"><label class="form-label">Last Name *</label><input class="form-control" id="a-ln" placeholder="Mehta"></div>
        <div class="form-group"><label class="form-label">Email *</label><input class="form-control" id="a-em" type="email" placeholder="arjun@email.com"></div>
        <div class="form-group"><label class="form-label">Phone</label><input class="form-control" id="a-ph" placeholder="98765 43210"></div>
        <div class="form-group"><label class="form-label">City</label><input class="form-control" id="a-ci" placeholder="New Delhi"></div>
        <div class="form-group"><label class="form-label">Status</label><select class="form-control" id="a-st"><option>Active</option><option>Inactive</option></select></div>
      </div>
      <div class="form-actions">
        <button class="btn btn-primary" onclick="addCustomer()">Register Customer</button>
        <button class="btn btn-outline" onclick="closeModal()">Cancel</button>
      </div>
    </div>`);
}
function addCustomer() {
  const fn=document.getElementById('a-fn').value.trim(), ln=document.getElementById('a-ln').value.trim(), em=document.getElementById('a-em').value.trim();
  if(!fn||!ln||!em){toast('Please fill required fields','error');return;}
  const colors=['#1E3932','#00A862','#CBA258','#2980B9','#8E44AD'];
  const newC={id:DATA.customers.length+1,first:fn,last:ln,email:em,phone:document.getElementById('a-ph').value||'—',city:document.getElementById('a-ci').value||'—',country:'India',dob:'',gender:'Prefer not to say',points:0,status:document.getElementById('a-st').value,color:colors[Math.floor(Math.random()*colors.length)],joined:new Date().toISOString().slice(0,10)};
  DATA.customers.unshift(newC);
  closeModal(); buildCustomerTable(); toast('Customer added successfully');
}

// ════════ PRODUCTS ════════
function renderProducts() {
  buildProductGrid();
  document.querySelectorAll('.filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.filter-chip').forEach(c=>c.classList.remove('active'));
      chip.classList.add('active');
      const cat = chip.dataset.cat;
      document.querySelectorAll('.product-card').forEach(card => {
        card.style.display = (cat==='all'||card.dataset.cat===cat) ? '' : 'none';
      });
    });
  });
}
function buildProductGrid() {
  const grid = document.getElementById('product-grid');
  if (!grid) return;
  DATA.products.forEach((p,i) => {
    grid.insertAdjacentHTML('beforeend',`
      <div class="product-card fade-up" data-cat="${p.cat}" style="animation-delay:${Math.min(i*.05,.4)}s" onclick="viewProduct(${p.id})">
        <div class="product-card-img">
          ${p.featured?'<div class="product-feat-badge">★ Featured</div>':''}
          ${p.emoji}
        </div>
        <div class="product-body">
          <div class="product-cat">${p.cat}</div>
          <div class="product-name">${p.name}</div>
          <div class="product-desc">${p.desc.slice(0,85)}…</div>
          <div class="product-footer">
            <span class="product-price">${money(p.price)}</span>
            <span class="product-rating">★ ${p.rating} <span class="text-muted">(${p.reviews})</span></span>
          </div>
        </div>
      </div>`);
  });
}
function viewProduct(id) {
  const p = getProduct(id);
  const buyers = DATA.payments.filter(pay=>pay.pid===id && pay.status==='Completed');
  const revenue= buyers.reduce((s,b)=>s+b.total,0);
  const buyerRows = buyers.slice(0,5).map(b=>{ const c=getCustomer(b.cid); return `<tr><td><div class="avatar-row">${avatar(c,'sm')}<span class="text-sm">${c.first} ${c.last}</span></div></td><td class="text-xs text-muted">${fDate(b.date)}</td></tr>`;}).join('') || `<tr><td colspan="2" style="text-align:center;padding:1rem;color:var(--ash);font-size:.82rem">No purchases yet</td></tr>`;
  openModal(`
    <div class="modal-head" style="text-align:center">
      <button class="modal-close">✕</button>
      <div style="font-size:4rem;margin:1rem 0">${p.emoji}</div>
      ${p.featured?'<span class="badge badge-warn" style="font-family:var(--font-body)">★ Featured</span>':''}
    </div>
    <div class="modal-body">
      <div class="product-cat" style="margin-bottom:.4rem">${p.cat}</div>
      <h3 style="font-family:var(--font-display);font-size:1.4rem;font-weight:600;margin-bottom:.5rem;color:var(--smoke)">${p.name}</h3>
      <p style="font-size:.82rem;color:var(--ash);margin-bottom:1.25rem;line-height:1.6">${p.desc}</p>
      <div style="font-family:var(--font-mono);font-size:1.5rem;font-weight:500;color:var(--siren);margin-bottom:1.25rem">${money(p.price)}</div>
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:.75rem;text-align:center;margin-bottom:1.25rem">
        <div><div class="kpi-val">${buyers.length}</div><div class="kpi-label">Orders</div></div>
        <div><div class="kpi-val" style="font-size:1rem">${money(revenue)}</div><div class="kpi-label">Revenue</div></div>
        <div><div class="kpi-val">${p.stock}</div><div class="kpi-label">In Stock</div></div>
      </div>
      <div style="font-size:.7rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--ash);margin-bottom:.75rem">Recent Buyers</div>
      <table><thead><tr><th>Customer</th><th>Date</th></tr></thead><tbody>${buyerRows}</tbody></table>
    </div>`);
}

// ════════ PAYMENTS ════════
let payFilter={status:'',method:''},payPage=1,payPP=10;
function renderPayments() {
  document.getElementById('sf')?.addEventListener('change',e=>{payFilter.status=e.target.value;payPage=1;buildPaymentTable();});
  document.getElementById('mf')?.addEventListener('change',e=>{payFilter.method=e.target.value;payPage=1;buildPaymentTable();});
  buildPaymentStats();
  buildPaymentCharts();
  buildPaymentTable();
}
function buildPaymentStats() {
  const comp = DATA.payments.filter(p=>p.status==='Completed');
  document.getElementById('pay-revenue').textContent  = money(comp.reduce((s,p)=>s+p.total,0));
  document.getElementById('pay-completed').textContent = comp.length;
  document.getElementById('pay-pending').textContent  = DATA.payments.filter(p=>p.status==='Pending').length;
  document.getElementById('pay-issues').textContent   = DATA.payments.filter(p=>p.status==='Failed'||p.status==='Refunded').length;
}
function buildPaymentCharts() {
  const comp = DATA.payments.filter(p=>p.status==='Completed');
  const byM  = {}; comp.forEach(p=>{byM[p.method]=(byM[p.method]||0)+p.total;});
  const sorted=Object.entries(byM).sort((a,b)=>b[1]-a[1]), maxM=Math.max(...sorted.map(e=>e[1]));
  const mc=document.getElementById('method-chart'); const cols=['','latte','siren','silver','latte'];
  if(mc) sorted.forEach(([m,t],i)=>{ mc.insertAdjacentHTML('beforeend',`<div class="bar-row"><span class="bar-lbl">${m}</span><div class="bar-track"><div class="bar-fill ${cols[i]||''}" data-w="${Math.round(t/maxM*100)}%"></div></div><span class="bar-val">${money(t)}</span></div>`); });

  const tot=DATA.payments.length||1;
  const ss={'Completed':DATA.payments.filter(p=>p.status==='Completed').length,'Pending':DATA.payments.filter(p=>p.status==='Pending').length,'Failed':DATA.payments.filter(p=>p.status==='Failed').length,'Refunded':DATA.payments.filter(p=>p.status==='Refunded').length};
  const sc=document.getElementById('status-chart'), sColors={Completed:'',Pending:'latte',Failed:'siren',Refunded:'silver'};
  if(sc) Object.entries(ss).forEach(([s,c])=>{ sc.insertAdjacentHTML('beforeend',`<div class="bar-row"><span class="bar-lbl">${s}</span><div class="bar-track"><div class="bar-fill ${sColors[s]}" data-w="${Math.round(c/tot*100)}%"></div></div><span class="bar-val">${c} (${Math.round(c/tot*100)}%)</span></div>`); });
  initBars();
}
function buildPaymentTable() {
  let filtered = DATA.payments.filter(p=>
    (!payFilter.status || p.status===payFilter.status) &&
    (!payFilter.method || p.method===payFilter.method)
  );
  const pages  = Math.ceil(filtered.length/payPP);
  const slice  = filtered.slice((payPage-1)*payPP, payPage*payPP);
  const tbody  = document.getElementById('payments-tbody');
  if(!tbody) return;
  tbody.innerHTML='';
  if(!slice.length){
    tbody.innerHTML=`<tr><td colspan="9"><div class="empty"><span class="empty-icon">💳</span><h3>No payments found</h3><p>Clear filters to see all records.</p></div></td></tr>`;
  } else {
    slice.forEach(pay=>{
      const c=getCustomer(pay.cid), p=getProduct(pay.pid);
      tbody.insertAdjacentHTML('beforeend',`
        <tr>
          <td class="td-mono">${pay.id}</td>
          <td><div class="avatar-row">${avatar(c,'sm')}<span class="text-sm no-wrap">${c.first} ${c.last}</span></div></td>
          <td class="text-sm hide-xs">${p.emoji} ${p.name.slice(0,22)}…</td>
          <td class="text-sm text-muted hide-sm">${pay.qty}</td>
          <td class="text-sm text-muted hide-sm">${pay.disc}%</td>
          <td class="font-mono text-sm no-wrap"><strong>${money(pay.total)}</strong></td>
          <td class="text-xs text-muted hide-xs no-wrap">${pay.method}</td>
          <td>${badge(pay.status)}</td>
          <td class="text-xs text-muted no-wrap hide-sm">${fDate(pay.date)}</td>
        </tr>`);
    });
  }
  const pgEl=document.getElementById('payments-pagination');
  if(pgEl){ pgEl.innerHTML='';
    if(pages>1){
      const info=document.createElement('span'); info.textContent=`Showing ${Math.min((payPage-1)*payPP+1,filtered.length)}–${Math.min(payPage*payPP,filtered.length)} of ${filtered.length}`;
      pgEl.appendChild(info);
      const btns=document.createElement('div'); btns.className='page-btns';
      for(let i=1;i<=pages;i++){const b=document.createElement('button');b.className=`page-btn${i===payPage?' active':''}`;b.textContent=i;b.onclick=()=>{payPage=i;buildPaymentTable();};btns.appendChild(b);}
      pgEl.appendChild(btns);
    }
  }
}

// ════════ CONTACT ════════
function renderContact() {
  buildInbox();
  document.getElementById('contact-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const fd=new FormData(e.target);
    DATA.messages.unshift({id:Date.now(),name:fd.get('name'),email:fd.get('email'),subject:fd.get('subject'),msg:fd.get('message'),read:false,date:new Date().toISOString().slice(0,10)});
    e.target.reset();
    toast('Message sent successfully! We\'ll respond within 24 hours.');
    buildInbox();
  });
  document.querySelector('.tab-nav')?.querySelectorAll('button').forEach(btn=>{
    btn.addEventListener('click',()=>{
      document.querySelectorAll('.tab-panel').forEach(p=>p.hidden=true);
      document.querySelectorAll('.tab-nav button').forEach(b=>b.classList.remove('btn-primary'));
      btn.classList.add('btn-primary');
      document.getElementById(btn.dataset.tab).hidden=false;
    });
  });
}
function buildInbox() {
  const el = document.getElementById('inbox-tbody');
  if(!el) return;
  const unread = DATA.messages.filter(m=>!m.read).length;
  const badge_el = document.getElementById('unread-badge');
  if(badge_el) { badge_el.textContent=unread||''; badge_el.style.display=unread?'':'none'; }
  el.innerHTML='';
  if(!DATA.messages.length){ el.innerHTML=`<tr><td colspan="7"><div class="empty"><span class="empty-icon">📭</span><h3>Empty Inbox</h3></div></td></tr>`; return; }
  DATA.messages.forEach(m=>{
    el.insertAdjacentHTML('beforeend',`
      <tr style="${!m.read?'background:rgba(0,168,98,.03)':''}">
        <td style="font-size:1rem">${m.read?'📖':'📩'}</td>
        <td class="text-sm" style="${!m.read?'font-weight:600':''}">${m.name}</td>
        <td class="text-xs text-muted hide-sm">${m.email}</td>
        <td class="text-sm hide-xs">${m.subject||'—'}</td>
        <td class="text-xs text-muted" style="max-width:200px">${m.msg.slice(0,65)}…</td>
        <td class="text-xs text-muted no-wrap hide-sm">${fDate(m.date)}</td>
        <td><div class="flex gap-2">
          ${!m.read?`<button class="btn btn-primary btn-sm" onclick="markRead(${m.id})">✓ Read</button>`:''}
          <button class="btn btn-sm" style="border:1px solid var(--border);color:var(--ash)" onclick="deleteMsg(${m.id})">Del</button>
        </div></td>
      </tr>`);
  });
}
function markRead(id){ const m=DATA.messages.find(m=>m.id===id); if(m){m.read=true;buildInbox();toast('Marked as read');}}
function deleteMsg(id){ const i=DATA.messages.findIndex(m=>m.id===id); if(i>-1){DATA.messages.splice(i,1);buildInbox();toast('Message deleted');}}
