import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import StepIndicator from '../components/StepIndicator';
import PriceBreakdown from '../components/PriceBreakdown';
import { getCarById, LOCATIONS } from '../api/cars';
import { useBooking } from '../context/BookingContext';
import './BookDates.css';

export default function BookDates() {
  const { id } = useParams();
  const navigate = useNavigate();
  const car = getCarById(id);

  const {
    setSelectedCar, bookingDates, setBookingDates,
    pickupLocation, setPickupLocation,
    dropoffLocation, setDropoffLocation,
    addons, addonPrices,
    getDays, getBasePrice, getAddonTotal, getTaxes, getTotal,
  } = useBooking();

  const [errors, setErrors] = useState({});
  const today = new Date().toISOString().split('T')[0];

  if (!car) return (
    <div style={{ padding: '160px 24px', textAlign: 'center' }}>
      <Navbar />
      <h2>Car not found</h2>
      <Link to="/cars" className="btn btn-primary" style={{ marginTop: 20 }}>Browse cars</Link>
    </div>
  );

  // Highlight booked dates
  const bookedSet = new Set(car.bookedDates || []);

  const validate = () => {
    const e = {};
    if (!bookingDates.pickup)    e.pickup   = 'Please select a pickup date';
    if (!bookingDates.dropoff)   e.dropoff  = 'Please select a drop-off date';
    if (!pickupLocation)         e.location = 'Please select a pickup location';
    if (bookingDates.pickup && bookingDates.dropoff && bookingDates.dropoff <= bookingDates.pickup)
      e.dropoff = 'Drop-off must be after pickup';
    return e;
  };

  const handleContinue = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setSelectedCar(car);
    navigate('/checkout/summary');
  };

  const days = getDays();

  return (
    <div className="bookdates-page">
      <Navbar />
      <div className="container bookdates-inner">

        <StepIndicator current={0} />

        <div className="bookdates-header">
          <div>
            <p className="label-caps">Step 1 of 3</p>
            <h1 className="display-md">Select your dates</h1>
          </div>
          <Link to={`/cars/${id}`} className="btn btn-ghost btn-sm">← Back to car</Link>
        </div>

        <div className="bookdates-body">
          {/* ── LEFT: Calendar + Locations ─────────────────── */}
          <div className="bookdates-left">

            {/* Car preview */}
            <div className="bookdates-car-preview">
              <img src={car.images[0]} alt={car.name} className="bookdates-car-img" />
              <div className="bookdates-car-info">
                <h3>{car.name}</h3>
                <p className="text-muted text-sm">{car.type} · {car.fuel} · {car.seats} seats</p>
                <p className="text-amber" style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: 6 }}>
                  ₹{car.pricePerDay.toLocaleString()}<span className="text-muted text-sm">/day</span>
                </p>
              </div>
            </div>

            {/* Date inputs */}
            <div className="date-fields">
              <div className="form-group">
                <label className="form-label" htmlFor="pickup-date">📅 Pickup date</label>
                <input
                  id="pickup-date"
                  type="date"
                  className={`input ${errors.pickup ? 'input-error' : ''}`}
                  value={bookingDates.pickup}
                  min={today}
                  onChange={e => {
                    setBookingDates(d => ({ ...d, pickup: e.target.value }));
                    setErrors(er => ({ ...er, pickup: '' }));
                  }}
                />
                {errors.pickup && <span className="field-error">{errors.pickup}</span>}
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="dropoff-date">📅 Drop-off date</label>
                <input
                  id="dropoff-date"
                  type="date"
                  className={`input ${errors.dropoff ? 'input-error' : ''}`}
                  value={bookingDates.dropoff}
                  min={bookingDates.pickup || today}
                  onChange={e => {
                    setBookingDates(d => ({ ...d, dropoff: e.target.value }));
                    setErrors(er => ({ ...er, dropoff: '' }));
                  }}
                />
                {errors.dropoff && <span className="field-error">{errors.dropoff}</span>}
              </div>
            </div>

            {/* Booked dates notice */}
            {car.bookedDates?.length > 0 && (
              <div className="booked-notice">
                <span>🔴</span>
                <p className="text-sm text-muted">
                  Booked dates: <strong style={{ color: 'var(--danger)' }}>{car.bookedDates.slice(0, 3).join(', ')}{car.bookedDates.length > 3 ? '…' : ''}</strong>
                </p>
              </div>
            )}

            {/* Location selectors */}
            <div className="location-fields">
              <div className="form-group">
                <label className="form-label" htmlFor="pickup-loc">📍 Pickup location</label>
                <select
                  id="pickup-loc"
                  className={`input ${errors.location ? 'input-error' : ''}`}
                  value={pickupLocation}
                  onChange={e => { setPickupLocation(e.target.value); setErrors(er => ({ ...er, location: '' })); }}
                >
                  <option value="">Select city</option>
                  {LOCATIONS.map(l => <option key={l} value={l}>{l}</option>)}
                </select>
                {errors.location && <span className="field-error">{errors.location}</span>}
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="dropoff-loc">📍 Drop-off location</label>
                <select
                  id="dropoff-loc"
                  className="input"
                  value={dropoffLocation}
                  onChange={e => setDropoffLocation(e.target.value)}
                >
                  <option value="">Same as pickup</option>
                  {LOCATIONS.map(l => <option key={l} value={l}>{l}</option>)}
                </select>
              </div>
            </div>
          </div>

          {/* ── RIGHT: Live price estimate ──────────────────── */}
          <div className="bookdates-right">
            <div className="price-estimate-card">
              <h3 className="label-caps" style={{ marginBottom: 16 }}>Live estimate</h3>

              {days > 0 ? (
                <>
                  <div className="estimate-days">
                    <span className="estimate-days-count">{days}</span>
                    <span className="text-muted text-sm">day{days !== 1 ? 's' : ''} selected</span>
                  </div>
                  <PriceBreakdown
                    car={car}
                    days={days}
                    addons={addons}
                    addonPrices={addonPrices}
                    base={getBasePrice()}
                    addonTotal={getAddonTotal()}
                    taxes={getTaxes()}
                    total={getTotal()}
                  />
                </>
              ) : (
                <div className="estimate-placeholder">
                  <span>📅</span>
                  <p className="text-muted text-sm">Select your dates to see the price estimate</p>
                </div>
              )}
            </div>

            <button
              id="continue-to-summary"
              className="btn btn-primary btn-full btn-lg"
              onClick={handleContinue}
              style={{ marginTop: 16 }}
            >
              Continue to summary →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
