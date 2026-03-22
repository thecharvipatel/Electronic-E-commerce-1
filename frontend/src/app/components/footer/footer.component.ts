import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="footer">
      <div class="footer-top">
        <div class="footer-brand">
          <h2 class="logo">ELECTRO</h2>
          <p>Defining the future of technology and electronics. Quality products, exceptional service.</p>
        </div>
        <div class="footer-links">
          <h3>Quick Links</h3>
          <nav>
            <a href="#">Home</a>
            <a href="#">Shop</a>
            <a href="#">Cart</a>
            <a href="#">Terms</a>
          </nav>
        </div>
        <div class="footer-social">
          <h3>Follow Us</h3>
          <div class="social-icons">
             <span>FB</span>
             <span>TW</span>
             <span>IG</span>
             <span>LI</span>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2026 ELECTRO E-commerce. Crafted for Excellence.</p>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: #050505;
      padding: 5rem 10% 2rem;
      border-top: 1px solid rgba(255, 255, 255, 0.05);
      color: #888;
    }
    .footer-top {
      display: grid;
      grid-template-columns: 2fr 1fr 1fr;
      gap: 4rem;
      margin-bottom: 4rem;
    }
    .logo { color: #00d2ff; font-weight: 800; margin-bottom: 1.5rem; letter-spacing: 2px; }
    .footer-brand p { max-width: 400px; line-height: 1.8; }
    h3 { color: #fff; margin-bottom: 1.5rem; font-size: 1.2rem; }
    .footer-links nav a { display: block; color: #888; text-decoration: none; margin-bottom: 0.8rem; transition: 0.3s; }
    .footer-links nav a:hover { color: #00d2ff; }
    .social-icons { display: flex; gap: 1rem; color: #fff; cursor: pointer; }
    .footer-bottom { border-top: 1px solid rgba(255, 255, 255, 0.05); padding-top: 2rem; text-align: center; font-size: 0.9rem; }
  `]
})
export class FooterComponent {}
