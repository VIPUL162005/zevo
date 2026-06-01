import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import ConfettiCanvas from '../components/ConfettiCanvas';
import Navbar from '../components/Navbar';
import './Confirmation.css';

export default function Confirmation() {
  const { id } = useParams();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 100);
    return () => clearTimeout(t);
  }, []);

  const pickupTime  = '10:00 AM';
  const pickupAddr  = 'Zevo Hub, MG Road, Bangalore';
  const returnDate  = new Date(Date.now() + 2 * 86400000).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <div className="confirm-page">
      <ConfettiCanvas />
      <Navbar />

      <div className="confirm-inner">
        {/* ── Animated checkmark ────────────────────────── */}
        <div className={`confirm-check-wrap ${show ? 'confirm-check-wrap--in' : ''}`}>
          <div className="confirm-check">
            <svg viewBox="0 0 52 52" className="confirm-check__svg">
              <circle className="confirm-check__circle" cx="26" cy="26" r="24" fill="none" stroke="#E8A020" strokeWidth="2.5"/>
              <path  className="confirm-check__tick"   d="M14 26l9 9 15-17" fill="none" stroke="#E8A020" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>

        {/* ── Heading ───────────────────────────────────── */}
        <div className={`confirm-text ${show ? 'confirm-text--in' : ''}`}>
          <p className="label-caps" style={{ color: 'var(--amber)', marginBottom: 8 }}>Booking confirmed</p>
          <h1 className="display-xl confirm-title">You're all set! 🎉</h1>
          <p className="text-muted confirm-sub">
            Your car is reserved. Get ready to drive your day.
          </p>
        </div>

        {/* ── Booking card ──────────────────────────────── */}
        <div className={`confirm-card ${show ? 'confirm-card--in' : ''}`}>
          <div className="confirm-card__ref-row">
            <span className="label-caps">Booking reference</span>
            <span className="confirm-ref">{id}</span>
          </div>

          <div className="divider" />

          <div className="confirm-details">
            <div className="confirm-detail-item">
              <span className="confirm-detail-label">📅 Pickup time</span>
              <span className="confirm-detail-val">{pickupTime}</span>
            </div>
            <div className="confirm-detail-item">
              <span className="confirm-detail-label">📍 Pickup address</span>
              <span className="confirm-detail-val">{pickupAddr}</span>
            </div>
            <div className="confirm-detail-item">
              <span className="confirm-detail-label">🔄 Return by</span>
              <span className="confirm-detail-val">{returnDate}</span>
            </div>
            <div className="confirm-detail-item">
              <span className="confirm-detail-label">📧 Receipt sent to</span>
              <span className="confirm-detail-val">your registered email</span>
            </div>
          </div>

          <div className="divider" />

          {/* Calendar link */}
          <a
            href={`https://calendar.google.com/calendar/r/eventedit?text=Zevo+Car+Pickup&details=Booking+${id}&location=${encodeURIComponent(pickupAddr)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="confirm-cal-link"
            id="add-to-calendar"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
              <line x1="12" y1="14" x2="12" y2="18"/><line x1="10" y1="16" x2="14" y2="16"/>
            </svg>
            Add to Google Calendar
          </a>
        </div>

        {/* ── Trust strip ───────────────────────────────── */}
        <div className={`confirm-trust ${show ? 'confirm-trust--in' : ''}`}>
          {['🔑 Keyless pickup', '🛡️ Fully insured', '📞 24/7 Support'].map(t => (
            <div key={t} className="confirm-trust-item">{t}</div>
          ))}
        </div>

        {/* ── CTAs ──────────────────────────────────────── */}
        <div className={`confirm-ctas ${show ? 'confirm-ctas--in' : ''}`}>
          <Link to="/dashboard" id="go-to-dashboard" className="btn btn-primary btn-lg">
            Go to dashboard
          </Link>
          <Link to="/cars" className="btn btn-outline btn-lg">
            Book another car
          </Link>
        </div>
      </div>
    </div>
  );
}
