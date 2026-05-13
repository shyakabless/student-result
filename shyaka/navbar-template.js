// navbar-template.js — injects navbar + modals + toast + print-modal into the page
(function() {
  const html = `
  <!-- PRINT MODAL -->
  <div id="print-modal-overlay">
    <div class="print-modal">
      <div class="print-modal-toolbar">
        <span class="print-modal-title">🖨️ Print Preview — Academic Result Sheet</span>
        <div class="print-modal-actions">
          <button class="btn-do-print" onclick="triggerPrint()">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
            Print / Save PDF
          </button>
          <button class="btn-close-print" onclick="closePrintModal()">✕ Close</button>
        </div>
      </div>
      <div id="print-area"></div>
    </div>
  </div>

  <!-- NAVBAR -->
  <nav id="navbar">
    <a class="nav-logo" onclick="navTo('home')">
      <div class="logo-icon">E</div>
      <div class="logo-text">EduTrack Pro<span>Result Management System</span></div>
    </a>
    <div class="nav-links">
      <a onclick="navTo('home')" id="nav-home">Home</a>
      <a onclick="navTo('services')" id="nav-services">Services</a>
      <a onclick="navTo('about')" id="nav-about">About Us</a>
      <a onclick="navTo('contact')" id="nav-contact">Contact</a>
      <a onclick="navTo('dashboard')" id="nav-dashboard" style="display:none">Dashboard</a>
    </div>
    <div class="nav-actions">
      <div class="user-badge" id="user-badge">
        <div class="user-avatar" id="user-avatar">JD</div>
        <span class="user-name" id="user-name-display">John Doe</span>
      </div>
      <button class="btn-nav-outline" onclick="openModal('login')" id="btn-login">Log In</button>
      <button class="btn-nav-fill" onclick="openModal('signup')" id="btn-signup">Sign Up Free</button>
      <button class="btn-logout" onclick="logout()" id="btn-logout">Log Out</button>
    </div>
  </nav>

  <!-- LOGIN MODAL -->
  <div class="overlay" id="overlay-login">
    <div class="modal">
      <button class="modal-close" onclick="closeModal('login')">✕</button>
      <div class="modal-logo"><div class="logo-icon">E</div><div><div class="logo-text" style="color:var(--navy)">EduTrack Pro</div></div></div>
      <h2>Welcome back</h2>
      <p class="sub">Sign in to access your result management dashboard.</p>
      <div class="form-group"><label>Email Address</label><input type="email" id="login-email" placeholder="you@school.edu" /></div>
      <div class="form-group"><label>Password</label><input type="password" id="login-pass" placeholder="••••••••" /></div>
      <button class="btn-primary" onclick="doLogin()">Sign In to Dashboard</button>
      <p class="modal-switch">Don't have an account? <a onclick="switchModal('login','signup')">Create one free</a></p>
    </div>
  </div>

  <!-- SIGNUP MODAL -->
  <div class="overlay" id="overlay-signup">
    <div class="modal">
      <button class="modal-close" onclick="closeModal('signup')">✕</button>
      <div class="modal-logo"><div class="logo-icon">E</div><div><div class="logo-text" style="color:var(--navy)">EduTrack Pro</div></div></div>
      <h2>Create your account</h2>
      <p class="sub">Join thousands of schools using EduTrack Pro.</p>
      <div class="form-row">
        <div class="form-group"><label>First Name</label><input type="text" id="signup-first" placeholder="John" /></div>
        <div class="form-group"><label>Last Name</label><input type="text" id="signup-last" placeholder="Doe" /></div>
      </div>
      <div class="form-group"><label>Email Address</label><input type="email" id="signup-email" placeholder="you@school.edu" /></div>
      <div class="form-group"><label>Role</label>
        <select id="signup-role"><option value="">Select your role</option><option>School Administrator</option><option>Teacher</option><option>Student</option><option>Parent</option></select>
      </div>
      <div class="form-group"><label>Password</label><input type="password" id="signup-pass" placeholder="Create a strong password" /></div>
      <button class="btn-primary" onclick="doSignup()">Create Account</button>
      <p class="modal-switch">Already have an account? <a onclick="switchModal('signup','login')">Sign in</a></p>
    </div>
  </div>

  <!-- TOAST -->
  <div class="toast" id="toast"></div>
  `;

  document.body.insertAdjacentHTML('afterbegin', html);
})();
