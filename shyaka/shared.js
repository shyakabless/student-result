// ===== SHARED STATE (sessionStorage) =====
// currentUser: { name, email } or null
// lastCheckedResult: result object or null

function getUser() {
  try { return JSON.parse(sessionStorage.getItem('edutrack_user')); } catch(e) { return null; }
}
function setUser(u) {
  if (u) sessionStorage.setItem('edutrack_user', JSON.stringify(u));
  else sessionStorage.removeItem('edutrack_user');
}
function getLastResult() {
  try { return JSON.parse(sessionStorage.getItem('edutrack_result')); } catch(e) { return null; }
}
function setLastResult(r) {
  if (r) sessionStorage.setItem('edutrack_result', JSON.stringify(r));
  else sessionStorage.removeItem('edutrack_result');
}

// ===== NAV =====
function navigate(page) {
  const pages = { home:'index.html', services:'services.html', about:'about.html', contact:'contact.html', dashboard:'dashboard.html' };
  if (pages[page]) window.location.href = pages[page];
}

// ===== NAVBAR INIT (call after DOM ready) =====
function initNavbar(activePage) {
  const user = getUser();
  const navDash = document.getElementById('nav-dashboard');

  // Mark active link
  const navEl = document.getElementById('nav-' + activePage);
  if (navEl) navEl.classList.add('active');

  if (user) {
    applyLoggedInUI(user);
  }

  // Show/hide dashboard link
  if (navDash) navDash.style.display = user ? 'inline' : 'none';
}

function applyLoggedInUI(user) {
  const initials = user.name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase();
  const avatarEl = document.getElementById('user-avatar');
  const nameEl = document.getElementById('user-name-display');
  const badgeEl = document.getElementById('user-badge');
  const btnLogin = document.getElementById('btn-login');
  const btnSignup = document.getElementById('btn-signup');
  const btnLogout = document.getElementById('btn-logout');
  const navDash = document.getElementById('nav-dashboard');

  if (avatarEl) avatarEl.textContent = initials;
  if (nameEl) nameEl.textContent = user.name;
  if (badgeEl) badgeEl.style.display = 'flex';
  if (btnLogin) btnLogin.style.display = 'none';
  if (btnSignup) btnSignup.style.display = 'none';
  if (btnLogout) btnLogout.style.display = 'inline-flex';
  if (navDash) navDash.style.display = 'inline';
}

// ===== MODAL =====
function openModal(type) {
  const el = document.getElementById('overlay-' + type);
  if (el) { el.classList.add('active'); document.body.style.overflow = 'hidden'; }
}
function closeModal(type) {
  const el = document.getElementById('overlay-' + type);
  if (el) { el.classList.remove('active'); document.body.style.overflow = ''; }
}
function switchModal(from, to) { closeModal(from); setTimeout(() => openModal(to), 200); }

// ===== AUTH =====
function doLogin() {
  const email = document.getElementById('login-email').value.trim();
  const pass = document.getElementById('login-pass').value.trim();
  if (!email || !pass) { showToast('⚠️ Please fill in all fields.'); return; }
  const name = email.split('@')[0].replace('.', ' ').replace(/\b\w/g, c => c.toUpperCase());
  const user = { name, email };
  setUser(user);
  closeModal('login');
  showToast('✅ Welcome back, ' + name + '!');
  setTimeout(() => window.location.href = 'dashboard.html', 800);
}
function doSignup() {
  const first = document.getElementById('signup-first').value.trim();
  const last = document.getElementById('signup-last').value.trim();
  const email = document.getElementById('signup-email').value.trim();
  const role = document.getElementById('signup-role').value;
  const pass = document.getElementById('signup-pass').value.trim();
  if (!first || !last || !email || !role || !pass) { showToast('⚠️ Please complete all fields.'); return; }
  document.getElementById('login-email').value = email;
  document.getElementById('login-pass').value = '';
  switchModal('signup', 'login');
  showToast('🎉 Account created! Please sign in, ' + first + '.');
}
function logout() {
  setUser(null);
  showToast('👋 You have been logged out.');
  setTimeout(() => window.location.href = 'index.html', 700);
}

// ===== GRADE =====
function scoreToGrade(s) {
  if (s >= 80) return 'A'; if (s >= 70) return 'B'; if (s >= 60) return 'C'; if (s >= 50) return 'D'; return 'F';
}

// ===== TOAST =====
function showToast(msg) {
  let t = document.getElementById('toast');
  if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3200);
}

// ===== OVERLAY CLOSE ON BACKDROP CLICK =====
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.overlay').forEach(o => {
    o.addEventListener('click', e => {
      if (e.target === o) { o.classList.remove('active'); document.body.style.overflow = ''; }
    });
  });

  // Close print modal on backdrop
  const pm = document.getElementById('print-modal-overlay');
  if (pm) pm.addEventListener('click', e => { if (e.target === pm) closePrintModal(); });
});

// ===== PRINT =====
function closePrintModal() {
  const el = document.getElementById('print-modal-overlay');
  if (el) { el.classList.remove('active'); document.body.style.overflow = ''; }
}
function triggerPrint() {
  const content = document.getElementById('print-area').innerHTML;
  const fonts = '<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet">';
  const styles = Array.from(document.querySelectorAll('link[rel=stylesheet],style')).map(s => s.tagName === 'LINK' ? `<link rel="stylesheet" href="${s.href}">` : s.outerHTML).join('');
  const win = window.open('', '_blank', 'width=900,height=700');
  win.document.write('<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"/><title>EduTrack Pro \u2014 Academic Result</title>' + fonts + styles + '<style>@page{size:A4 portrait;margin:18mm 16mm 20mm 16mm;}html,body{background:white!important;margin:0;padding:0;}body *{visibility:visible!important;}#print-area{position:static!important;width:100%!important;padding:0!important;}#print-area::before{display:none!important;}.print-student-banner,.print-logo-icon,.psb-grade,.print-table thead tr,.print-summary,.print-official-strip,.pg-A,.pg-B,.pg-C,.pg-D,.pg-F,.pr-excellent,.pr-good,.pr-average,.pr-pass,.pr-fail{-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important;}.print-student-banner,.print-summary,.print-footer{page-break-inside:avoid!important;}.print-table tr{page-break-inside:avoid!important;}</style></head><body><div id="print-area">' + content + '</div><script>window.onload=function(){setTimeout(function(){window.print();},400);};<\/script></body></html>');
  win.document.close();
}

// ===== NAVBAR FOOTER LINKS =====
// Called inline in each page's HTML for footer/nav navigation links
function navTo(page) { navigate(page); }
