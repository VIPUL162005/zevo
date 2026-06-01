import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <div className="footer__logo">
            <svg width="22" height="18" viewBox="0 0 28 22" fill="none">
              <path d="M4 11L10 2H18L24 11" stroke="#E8A020" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M24 11L18 20H10L4 11" stroke="#E8A020" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.5"/>
            </svg>
            <span>ZEVO</span>
          </div>
          <p className="footer__tagline">Drive your day.</p>
          <p className="footer__copy">© 2026 Zevo Car Rental. All rights reserved.</p>
        </div>

        <div className="footer__cols">
          <div className="footer__col">
            <h4>Browse</h4>
            <Link to="/cars">All Cars</Link>
            <Link to="/cars?type=SUV">SUVs</Link>
            <Link to="/cars?type=Sedan">Sedans</Link>
            <Link to="/cars?type=Electric">Electric</Link>
          </div>
          <div className="footer__col">
            <h4>Company</h4>
            <a href="#">About Zevo</a>
            <a href="#">Careers</a>
            <a href="#">Press</a>
            <a href="#">Blog</a>
          </div>
          <div className="footer__col">
            <h4>Support</h4>
            <a href="#">Help Centre</a>
            <a href="#">Contact Us</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
      <div className="footer__bottom">
        <div className="container">
          <p>Instant booking · 200+ vehicles · Free cancellation · 24/7 roadside support</p>
        </div>
      </div>
    </footer>
  );
}
