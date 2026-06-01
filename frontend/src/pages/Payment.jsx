import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import StepIndicator from '../components/StepIndicator';
import { useBooking } from '../context/BookingContext';
import './Payment.css';

const BOOKING_ID = () => 'ZV-2026-' + Math.floor(1000 + Math.random() * 9000);

export default function Payment() {
  const navigate = useNavigate();
  const { selectedCar, bookingDates, getTotal, getDays, resetBooking } = useBooking();

  const [tab,     setTab]     = useState('card'); // 'card' | 'upi'
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState('');

  // Card fields
  const [card, setCard] = useState({ number: '', expiry: '', cvv: '', name: '' });
  const [upi,  setUpi]  = useState('');
  const [cardErrors, setCardErrors] = useState({});

  if (!selectedCar) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
        <p className="text-muted">No booking in progress.</p>
        <Link to="/cars" className="btn btn-primary">Browse cars</Link>
      </div>
    );
  }

  const formatCard   = v => v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
  const formatExpiry = v => v.replace(/\D/g, '').slice(0, 4).replace(/(\d{2})(\d)/, '$1/$2');

  const validateCard = () => {
    const e = {};
    const raw = card.number.replace(/\s/g, '');
    if (raw.length < 16)           e.number = 'Enter a valid 16-digit card number';
    if (!card.name.trim())         e.name   = 'Name on card is required';
    if (card.expiry.length < 5)    e.expiry = 'Enter a valid expiry MM/YY';
    if (card.cvv.length < 3)       e.cvv    = 'CVV must be 3–4 digits';
    return e;
  };

  const validateUpi = () => {
    const e = {};
    if (!/^[\w.]+@[\w]+$/.test(upi)) e.upi = 'Enter a valid UPI ID (e.g. name@upi)';
    return e;
  };

  const handlePay = async () => {
    setError('');
    let errs = {};
    if (tab === 'card') errs = validateCard();
    else errs = validateUpi();

    if (Object.keys(errs).length) { setCardErrors(errs); return; }

    setLoading(true);
    await new Promise(r => setTimeout(r, 2200)); // simulate payment

    // 10% chance of failure for realism demo
    if (Math.random() < 0.1) {
      setLoading(false);
      setError('Payment declined. Please check your details and try again.');
      return;
    }

    const bookingId = BOOKING_ID();
    resetBooking();
    navigate(`/bookings/${bookingId}/success`);
  };

  const total = getTotal();
  const days  = getDays();

  return (
    <div className="payment-page">
      <Navbar />
      <div className="container payment-inner">
        <StepIndicator current={2} />

        <div className="payment-header">
          <div>
            <p className="label-caps">Step 3 of 3</p>
            <h1 className="display-md">Secure payment</h1>
          </div>
          <Link to="/checkout/summary" className="btn btn-ghost btn-sm">← Back to summary</Link>
        </div>

        <div className="payment-body">
          {/* ── LEFT: Payment form ─────────────────────────── */}
          <div className="payment-left">

            {/* Tab switcher */}
            <div className="pay-tabs">
              <button
                id="tab-card"
                className={`pay-tab ${tab === 'card' ? 'pay-tab--active' : ''}`}
                onClick={() => { setTab('card'); setCardErrors({}); setError(''); }}
              >
                💳 Credit / Debit card
              </button>
              <button
                id="tab-upi"
                className={`pay-tab ${tab === 'upi' ? 'pay-tab--active' : ''}`}
                onClick={() => { setTab('upi'); setCardErrors({}); setError(''); }}
              >
                📱 UPI
              </button>
            </div>

            {/* Card form */}
            {tab === 'card' && (
              <div className="pay-form anim-fade-in">
                <div className="form-group">
                  <label className="form-label" htmlFor="card-number">Card number</label>
                  <input
                    id="card-number"
                    type="text"
                    className={`input ${cardErrors.number ? 'input-error' : ''}`}
                    placeholder="1234 5678 9012 3456"
                    value={card.number}
                    maxLength={19}
                    onChange={e => setCard(c => ({ ...c, number: formatCard(e.target.value) }))}
                    inputMode="numeric"
                    autoComplete="cc-number"
                  />
                  {cardErrors.number && <span className="field-error">{cardErrors.number}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="card-name">Name on card</label>
                  <input
                    id="card-name"
                    type="text"
                    className={`input ${cardErrors.name ? 'input-error' : ''}`}
                    placeholder="Arjun Mehta"
                    value={card.name}
                    onChange={e => setCard(c => ({ ...c, name: e.target.value }))}
                    autoComplete="cc-name"
                  />
                  {cardErrors.name && <span className="field-error">{cardErrors.name}</span>}
                </div>

                <div className="pay-form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="card-expiry">Expiry (MM/YY)</label>
                    <input
                      id="card-expiry"
                      type="text"
                      className={`input ${cardErrors.expiry ? 'input-error' : ''}`}
                      placeholder="08/27"
                      value={card.expiry}
                      maxLength={5}
                      onChange={e => setCard(c => ({ ...c, expiry: formatExpiry(e.target.value) }))}
                      inputMode="numeric"
                      autoComplete="cc-exp"
                    />
                    {cardErrors.expiry && <span className="field-error">{cardErrors.expiry}</span>}
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="card-cvv">CVV</label>
                    <input
                      id="card-cvv"
                      type="password"
                      className={`input ${cardErrors.cvv ? 'input-error' : ''}`}
                      placeholder="•••"
                      value={card.cvv}
                      maxLength={4}
                      onChange={e => setCard(c => ({ ...c, cvv: e.target.value.replace(/\D/g, '').slice(0, 4) }))}
                      inputMode="numeric"
                      autoComplete="cc-csc"
                    />
                    {cardErrors.cvv && <span className="field-error">{cardErrors.cvv}</span>}
                  </div>
                </div>
              </div>
            )}

            {/* UPI form */}
            {tab === 'upi' && (
              <div className="pay-form anim-fade-in">
                <div className="form-group">
                  <label className="form-label" htmlFor="upi-id">UPI ID</label>
                  <input
                    id="upi-id"
                    type="text"
                    className={`input ${cardErrors.upi ? 'input-error' : ''}`}
                    placeholder="yourname@upi"
                    value={upi}
                    onChange={e => setUpi(e.target.value)}
                    autoComplete="off"
                  />
                  {cardErrors.upi && <span className="field-error">{cardErrors.upi}</span>}
                </div>
                <div className="upi-apps">
                  {['GPay', 'PhonePe', 'Paytm', 'BHIM'].map(app => (
                    <div key={app} className="upi-app-chip">{app}</div>
                  ))}
                </div>
              </div>
            )}

            {/* Error banner */}
            {error && (
              <div className="pay-error anim-fade-in">
                <span>⚠️</span>
                <div>
                  <strong>Payment failed</strong>
                  <p className="text-sm">{error}</p>
                </div>
                <button className="btn btn-sm btn-outline" onClick={() => setError('')}>Retry</button>
              </div>
            )}

            {/* Pay button */}
            <button
              id="pay-btn"
              className="btn btn-primary btn-full btn-lg pay-btn"
              onClick={handlePay}
              disabled={loading}
            >
              {loading ? (
                <><span className="spinner" /> Processing payment…</>
              ) : (
                <>Pay ₹{total.toLocaleString()} →</>
              )}
            </button>

            <p className="pay-security">
              🔒 SSL encrypted · PCI-DSS compliant · Your data is never stored
            </p>
          </div>

          {/* ── RIGHT: Order recap ─────────────────────────── */}
          <div className="payment-right">
            <div className="order-recap">
              <h3 className="label-caps" style={{ marginBottom: 16 }}>Order recap</h3>
              <div className="order-recap__car">
                <img src={selectedCar.images[0]} alt={selectedCar.name} className="order-recap__img" />
                <div>
                  <p style={{ fontWeight: 700 }}>{selectedCar.name}</p>
                  <p className="text-muted text-xs">{selectedCar.type} · {days} day{days !== 1 ? 's' : ''}</p>
                </div>
              </div>
              <div className="order-recap__dates">
                <div className="order-recap__row">
                  <span className="text-muted text-xs">Pickup</span>
                  <span className="text-sm">{bookingDates.pickup || '—'}</span>
                </div>
                <div className="order-recap__row">
                  <span className="text-muted text-xs">Return</span>
                  <span className="text-sm">{bookingDates.dropoff || '—'}</span>
                </div>
              </div>
              <div className="divider" />
              <div className="order-recap__total">
                <span className="text-muted">Total due</span>
                <span className="order-recap__amount">₹{total.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
