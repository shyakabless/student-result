// footer-template.js — injects footer into the page
(function() {
  const html = `
  <footer>
    <div class="footer-grid">
      <div class="footer-brand">
        <div class="nav-logo" style="margin-bottom:4px"><div class="logo-icon">E</div><div class="logo-text">EduTrack Pro<span>Result Management System</span></div></div>
        <p>The most trusted student result management platform for schools. Simplifying education, one grade at a time.</p>
        <div class="footer-social"><a class="social-btn">𝕏</a><a class="social-btn">in</a><a class="social-btn">f</a><a class="social-btn">📧</a></div>
      </div>
      <div class="footer-col"><h4>Platform</h4><ul>
        <li><a onclick="navTo('home')">Home</a></li>
        <li><a onclick="navTo('services')">Services</a></li>
        <li><a onclick="navTo('about')">About Us</a></li>
        <li><a onclick="navTo('contact')">Contact</a></li>
      </ul></div>
      <div class="footer-col"><h4>Features</h4><ul>
        <li><a>Result Entry</a></li><li><a>Analytics</a></li><li><a>Transcripts</a></li><li><a>Parent Portal</a></li><li><a>SMS Alerts</a></li>
      </ul></div>
      <div class="footer-col"><h4>Support</h4><ul>
        <li><a>Help Center</a></li><li><a>Documentation</a></li><li><a>Training Videos</a></li>
        <li><a onclick="navTo('contact')">Get a Demo</a></li><li><a>System Status</a></li>
      </ul></div>
    </div>
    <div class="footer-bottom">
      <span class="footer-copy">© 2024 EduTrack Pro. All rights reserved. Made with ❤️ in Kigali, Rwanda.</span>
      <div class="footer-links"><a>Privacy Policy</a><a>Terms of Service</a><a>Cookie Policy</a></div>
    </div>
  </footer>
  `;
  document.body.insertAdjacentHTML('beforeend', html);
})();
