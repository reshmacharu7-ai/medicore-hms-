// ============================================================
// CORE UTILITIES — Frontend Only (No Supabase)
// ============================================================

// ── Theme ──
function initTheme() {
  const saved = localStorage.getItem('hms-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('hms-theme', next);
}

// Auth Helpers
let currentUser = null;
let currentRole = null;
let currentProfile = null;

function signOut() {
  MockAuth.signOut();
  const depth = window.location.pathname.includes('/pages/') ? '../' : '';
  window.location.href = depth + 'login.html';
}

// Toast
function toast(msg, type = 'info', duration = 3500) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.innerHTML = `<span class="toast-icon">${icons[type]||icons.info}</span><span class="toast-msg">${msg}</span><span class="toast-close" onclick="dismissToast(this.parentElement)">✕</span>`;
  container.appendChild(el);
  setTimeout(() => dismissToast(el), duration);
}

function dismissToast(el) {
  if (!el || el._dismissing) return;
  el._dismissing = true;
  el.style.animation = 'slideOut 0.3s ease forwards';
  setTimeout(() => el.remove(), 300);
}

function openModal(id) {
  const o = document.getElementById(id);
  if (o) { o.classList.add('show'); document.body.style.overflow = 'hidden'; }
}
function closeModal(id) {
  const o = document.getElementById(id);
  if (o) { o.classList.remove('show'); document.body.style.overflow = ''; }
}
function setupModalClose() {
  document.querySelectorAll('.modal-overlay').forEach(o => {
    o.addEventListener('click', e => { if (e.target === o) closeModal(o.id); });
  });
  document.querySelectorAll('.modal-close').forEach(btn => {
    btn.addEventListener('click', () => { const o = btn.closest('.modal-overlay'); if (o) closeModal(o.id); });
  });
}

function initSidebar() {
  const sidebar = document.querySelector('.sidebar');
  const overlay = document.querySelector('.sidebar-overlay');
  const toggleBtn = document.querySelector('.menu-toggle');
  toggleBtn?.addEventListener('click', () => {
    sidebar.classList.toggle('mobile-open');
    if (overlay) overlay.style.display = sidebar.classList.contains('mobile-open') ? 'block' : 'none';
  });
  overlay?.addEventListener('click', () => {
    sidebar.classList.remove('mobile-open');
    if (overlay) overlay.style.display = 'none';
  });
  const currentPage = window.location.pathname.split('/').pop().replace('.html','');
  document.querySelectorAll('.nav-item').forEach(item => {
    const page = item.dataset.page;
    if (page === currentPage || (currentPage===''&&page==='dashboard') || (currentPage==='index'&&page==='dashboard')) item.classList.add('active');
  });
}

function initDropdowns() {
  document.querySelectorAll('[data-dropdown]').forEach(trigger => {
    trigger.addEventListener('click', e => { e.stopPropagation(); const t = document.getElementById(trigger.dataset.dropdown); if(t) t.classList.toggle('show'); });
  });
  document.addEventListener('click', () => {
    document.querySelectorAll('.dropdown-menu.show,.notif-panel.show').forEach(el => el.classList.remove('show'));
  });
}

class Paginator {
  constructor({ data, perPage=10, renderRow, tableBody, paginationEl, id }) {
    this.id = id || 'p_'+Date.now(); this.data=data; this.perPage=perPage; this.renderRow=renderRow;
    this.tableBody=tableBody; this.paginationEl=paginationEl; this.page=1; this.filtered=[...data];
    paginators[this.id]=this; this.render();
  }
  setData(d){ this.data=d; this.filtered=[...d]; this.page=1; this.render(); }
  filter(fn){ this.filtered=fn?this.data.filter(fn):[...this.data]; this.page=1; this.render(); }
  get totalPages(){ return Math.max(1,Math.ceil(this.filtered.length/this.perPage)); }
  get pageData(){ const s=(this.page-1)*this.perPage; return this.filtered.slice(s,s+this.perPage); }
  render(){
    if(this.tableBody){
      this.tableBody.innerHTML=this.filtered.length===0
        ?`<tr><td colspan="20"><div class="empty-state"><div class="empty-icon">🔍</div><h3>No records found</h3><p>Try adjusting your search or filters</p></div></td></tr>`
        :this.pageData.map(this.renderRow).join('');
    }
    if(this.paginationEl) this.renderPagination();
  }
  renderPagination(){
    const s=Math.min((this.page-1)*this.perPage+1,this.filtered.length);
    const e=Math.min(this.page*this.perPage,this.filtered.length);
    const infoEl=this.paginationEl.querySelector('.pagination-info');
    const ctrlEl=this.paginationEl.querySelector('.pagination-controls');
    if(infoEl) infoEl.textContent=`Showing ${s}–${e} of ${this.filtered.length} entries`;
    if(!ctrlEl) return;
    let html=`<button class="page-btn" onclick="paginators['${this.id}']?.goTo(${this.page-1})" ${this.page<=1?'disabled':''}>‹</button>`;
    for(let i=1;i<=this.totalPages;i++){
      if(i===1||i===this.totalPages||Math.abs(i-this.page)<=1) html+=`<button class="page-btn ${i===this.page?'active':''}" onclick="paginators['${this.id}']?.goTo(${i})">${i}</button>`;
      else if(Math.abs(i-this.page)===2) html+=`<span class="page-btn" style="cursor:default">…</span>`;
    }
    html+=`<button class="page-btn" onclick="paginators['${this.id}']?.goTo(${this.page+1})" ${this.page>=this.totalPages?'disabled':''}>›</button>`;
    ctrlEl.innerHTML=html;
  }
  goTo(p){ if(p>=1&&p<=this.totalPages){ this.page=p; this.render(); } }
}
const paginators={};

function formatDate(d){ if(!d) return '—'; return new Date(d).toLocaleDateString('en-IN',{month:'short',day:'numeric',year:'numeric'}); }
function formatDateTime(d){ if(!d) return '—'; return new Date(d).toLocaleString('en-IN',{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'}); }
function formatCurrency(a){ return '₹'+Number(a||0).toLocaleString('en-IN'); }
function getInitials(name){ if(!name) return '?'; return name.split(' ').map(n=>n[0]).join('').toUpperCase().slice(0,2); }
function randomGradient(seed){
  const g=['linear-gradient(135deg,#0ea5e9,#10b981)','linear-gradient(135deg,#8b5cf6,#0ea5e9)','linear-gradient(135deg,#f59e0b,#ef4444)','linear-gradient(135deg,#10b981,#06d6a0)','linear-gradient(135deg,#6366f1,#8b5cf6)','linear-gradient(135deg,#ec4899,#8b5cf6)'];
  return g[(seed||'').charCodeAt(0)%g.length]||g[0];
}
function animateCounter(el,target,duration=900){
  if(!el) return; const t0=performance.now();
  function u(t){ const p=Math.min((t-t0)/duration,1); el.textContent=Math.round(target*(1-Math.pow(1-p,3))); if(p<1) requestAnimationFrame(u); }
  requestAnimationFrame(u);
}
function validateForm(formEl){
  let ok=true;
  formEl.querySelectorAll('[required]').forEach(f=>{
    if(!f.value.trim()){ f.style.borderColor='var(--danger)'; f.style.boxShadow='0 0 0 3px rgba(239,68,68,0.15)'; ok=false; f.addEventListener('input',()=>{f.style.borderColor='';f.style.boxShadow='';},{once:true}); }
  });
  return ok;
}
function confirm(message, onConfirm){
  const o=document.getElementById('confirmModal');
  if(!o){ if(window.confirm(message)) onConfirm(); return; }
  document.getElementById('confirmMsg').textContent=message;
  openModal('confirmModal');
  document.getElementById('confirmBtn').onclick=()=>{ closeModal('confirmModal'); onConfirm(); };
}

function initCommon(){
  initTheme(); initSidebar(); initDropdowns(); setupModalClose();
  document.getElementById('themeToggle')?.addEventListener('click', toggleTheme);
  document.getElementById('logoutBtn')?.addEventListener('click', signOut);
  const user = MockAuth.getUser();
  if(user){
    currentUser=user; currentRole=user.role; currentProfile=user;
    const nameEl=document.getElementById('sidebarUserName');
    const roleEl=document.getElementById('sidebarUserRole');
    const avatarEl=document.getElementById('sidebarAvatar');
    if(nameEl) nameEl.textContent=user.full_name||user.email;
    if(roleEl) roleEl.textContent=user.role||'admin';
    if(avatarEl) avatarEl.textContent=getInitials(user.full_name||user.email);
  }
  const notifs=MockDB.getAll('notifications');
  const unread=notifs.filter(n=>!n.is_read).length;
  const dot=document.querySelector('.notif-dot');
  if(dot) dot.style.display=unread>0?'block':'none';
}
