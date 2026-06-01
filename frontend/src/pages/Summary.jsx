import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import StepIndicator from '../components/StepIndicator';
import AddOnToggle from '../components/AddOnToggle';
import PriceBreakdown from '../components/PriceBreakdown';
import { useBooking } from '../context/BookingContext';
import './Summary.css';

export default function Summary() {
  const navigate = useNavigate();
  const {
    selectedCar, bookingDates, pickupLocation, dropoffLocation,
    addons, toggleAddon, addonPrices,
    getDays, getBasePrice, getAddonTotal, getTaxes, getTotal,
  } = useBooking();

  const [agreed, setAgreed] = useState(false);
  const [agreeErr, setAgreeErr] = useState(false);

  if (!selectedCar) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
        <p className="text-muted">No booking in progress.</p>
        <Link to="/cars" className="btn btn-primary">Browse cars</Link>
      </div>
    );
  }

  const days = getDays();

  const handleProceed = () => {
    if (!agreed) { setAgreeErr(true); return; }
    navigate('/checkout/payment');
  };

  return (
    <div className="summary-page">
      <Navbar />
      <div className="container summary-inner">
        <StepIndicator current={1} />

        <div className="summary-header">
          <div>
            <p className="label-caps">Step 2 of 3</p>
            <h1 className="display-md">Booking summary</h1>
          </div>
          <Link to={`/cars/${selectedCar.id}/book`} className="btn btn-ghost btn-sm">← Back to dates</Link>
        </div>

        <div className="summary-body">
          {/* ── LEFT ──────────────────────────────────────────── */}
          <div className="summary-left">

            {/* Order review card */}
            <div className="order-card">
              <div className="order-card__img">
                <img src={selectedCar.images[0]} alt={selectedCar.name} />
              </div>
              <div className="order-card__info">
                <span className="badge badge-muted">{selectedCar.type}</span>
                <h2 className="order-card__name">{selectedCar.name}</h2>
                <p className="text-muted text-sm">{selectedCar.fuel} · {selectedCar.transmission} · {selectedCar.seats} seats</p>

                <div className="order-card__dates">
                  <div className="order-date-item">
                    <span className="label-caps">Pickup</span>
                    <span className="order-date-val">{bookingDates.pickup || '—'}</span>
                    <span className="text-muted text-xs">{pickupLocation || 'Location TBD'}</span>
                  </div>
                  <div className="order-date-arrow">→</div>
                  <div className="order-date-item">
                    <span className="label-caps">Return</span>
                    <span className="order-date-val">{bookingDates.dropoff || '—'}</span>
                    <span className="text-muted text-xs">{dropoffLocation || pickupLocation || 'Same location'}</span>
                  </div>
                  <div className="order-date-item order-date-item--days">
                    <span className="label-caps">Duration</span>
                    <span className="order-date-val text-amber">{days} day{days !== 1 ? 's' : ''}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Add-ons */}
            <div className="summary-section">
              <h3 className="label-caps" style={{ marginBottom: 14 }}>Optional add-ons</h3>
              <AddOnToggle addons={addons} addonPrices={addonPrices} toggleAddon={toggleAddon} days={days} />
            </div>

            {/* T&Cs */}
            <div className={`tandc-box ${agreeErr ? 'tandc-box--error' : ''}`}>
              <label className="tandc-label" htmlFor="agree-checkbox">
                <input
                  id="agree-checkbox"
                  type="checkbox"
                  className="tandc-check"
                  checked={agreed}
                  onChange={e => { setAgreed(e.target.checked); setAgreeErr(false); }}
                />
                <span>
                  I agree to the{' '}
                  <a href="#" className="text-amber">Terms & Conditions</a>
                  {' '}and{' '}
                  <a href="#" className="text-amber">Rental Policy</a>.
                  I confirm all selected dates and locations are correct.
                </span>
              </label>
              {agreeErr && <p className="field-error" style={{ marginTop: 8 }}>Please accept the terms to continue.</p>}
            </div>
          </div>

          {/* ── RIGHT ─────────────────────────────────────────── */}
          <div className="summary-right">
            <PriceBreakdown
              car={selectedCar}
              days={days}
              addons={addons}
              addonPrices={addonPrices}
              base={getBasePrice()}
              addonTotal={getAddonTotal()}
              taxes={getTaxes()}
              total={getTotal()}
            />

            <button
              id="proceed-to-pay"
              className="btn btn-primary btn-full btn-lg"
              style={{ marginTop: 16 }}
              onClick={handleProceed}
            >
              Proceed to pay ₹{getTotal().toLocaleString()} →
            </button>

            <p className="summary-secure">
              🔒 Secured with 256-bit SSL encryption
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
