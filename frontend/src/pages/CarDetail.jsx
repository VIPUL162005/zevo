import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { getCarById } from '../api/cars';
import { useBooking } from '../context/BookingContext';
import './CarDetail.css';

const StarIcon = ({ filled }) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill={filled ? '#E8A020' : 'none'} stroke="#E8A020" strokeWidth="1.5">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
  </svg>
);

export default function CarDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const car = getCarById(id);
  const { setSelectedCar } = useBooking();

  const [activeImg, setActiveImg] = useState(0);

  if (!car) {
    return (
      <div className="not-found">
        <Navbar />
        <div className="container" style={{ padding: '160px 24px', textAlign: 'center' }}>
          <h1 className="display-lg">Car not found</h1>
          <p className="text-muted" style={{ margin: '16px 0 28px' }}>This vehicle doesn't exist or was removed.</p>
          <Link to="/cars" className="btn btn-primary">Browse cars</Link>
        </div>
      </div>
    );
  }

  const handleBook = () => {
    setSelectedCar(car);
    navigate(`/cars/${car.id}/book`);
  };

  const specs = [
    { label: 'Engine',       value: car.engine },
    { label: 'Fuel',         value: car.fuel },
    { label: 'Transmission', value: car.transmission },
    { label: 'Seats',        value: `${car.seats} passengers` },
    { label: 'Mileage',      value: car.mileage },
    { label: 'AC',           value: car.ac ? 'Yes' : 'No' },
    { label: 'GPS',          value: car.gps ? 'Included' : 'Add-on' },
    { label: 'Location',     value: car.location },
  ];

  return (
    <div className="cardetail-page">
      <Navbar />

      <main className="container cardetail-main page-enter">

        {/* ── BREADCRUMB ─────────────────────────────────────── */}
        <div className="cardetail-breadcrumb">
          <Link to="/cars" className="text-muted text-sm">← Back to fleet</Link>
          <span className="text-muted text-sm"> / {car.name}</span>
        </div>

        {/* ── IMAGE GALLERY ──────────────────────────────────── */}
        <div className="gallery">
          <div className="gallery__main">
            <img src={car.images[activeImg]} alt={car.name} className="gallery__main-img" />
            <div className={`gallery__avail ${car.available ? 'badge-available' : 'badge-booked'}`}>
              {car.available ? '✓ Available' : '✗ Booked'}
            </div>
          </div>
          <div className="gallery__thumbs">
            {car.images.map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`View ${i + 1}`}
                className={`gallery__thumb ${i === activeImg ? 'gallery__thumb--active' : ''}`}
                onClick={() => setActiveImg(i)}
              />
            ))}
          </div>
        </div>

        {/* ── TWO-COLUMN BODY ────────────────────────────────── */}
        <div className="cardetail-body">

          {/* Left — Specs + Reviews */}
          <div className="cardetail-left">
            <div className="cardetail-title-row">
              <div>
                <span className="badge badge-muted" style={{ marginBottom: 10 }}>{car.type}</span>
                <h1 className="display-lg cardetail-name">{car.name}</h1>
                <div className="cardetail-rating">
                  {[1,2,3,4,5].map(s => <StarIcon key={s} filled={s <= Math.round(car.rating)} />)}
                  <span>{car.rating}</span>
                  <span className="text-muted text-xs">({car.reviewCount} reviews)</span>
                </div>
              </div>
            </div>

            <p className="cardetail-desc">{car.description}</p>

            {/* Spec table */}
            <div className="spec-table">
              <h3 className="spec-table__title label-caps">Specifications</h3>
              <div className="spec-table__grid">
                {specs.map(s => (
                  <div key={s.label} className="spec-table__row">
                    <span className="spec-table__label">{s.label}</span>
                    <span className="spec-table__value">{s.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews */}
            <div className="reviews">
              <h3 className="reviews__title label-caps">Guest reviews</h3>
              <div className="reviews__list">
                {car.reviews.map(r => (
                  <div key={r.id} className="review-card">
                    <div className="review-card__header">
                      <div className="review-card__avatar">{r.author[0]}</div>
                      <div>
                        <div className="review-card__author">{r.author}</div>
                        <div className="review-card__date text-xs text-muted">{r.date}</div>
                      </div>
                      <div className="review-card__stars">
                        {[1,2,3,4,5].map(s => <StarIcon key={s} filled={s <= r.rating} />)}
                      </div>
                    </div>
                    <p className="review-card__text">{r.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right — Sticky booking panel */}
          <aside className="cardetail-booking-panel">
            <div className="booking-panel">
              <div className="booking-panel__price">
                <span className="booking-panel__amount">₹{car.pricePerDay.toLocaleString()}</span>
                <span className="booking-panel__per text-muted">/day</span>
              </div>
              <p className="text-muted text-sm" style={{ marginBottom: 20 }}>
                + taxes & add-ons at checkout
              </p>

              <div className="booking-panel__specs">
                {[
                  { icon: '👥', text: `${car.seats} seats` },
                  { icon: '⛽', text: car.fuel },
                  { icon: '⚙️', text: car.transmission },
                  { icon: '❄️', text: car.ac ? 'AC' : 'No AC' },
                ].map(s => (
                  <div key={s.text} className="booking-panel__spec">
                    <span>{s.icon}</span>
                    <span className="text-sm">{s.text}</span>
                  </div>
                ))}
              </div>

              <div className="divider" />

              {car.available ? (
                <button
                  id="book-now-btn"
                  className="btn btn-primary btn-full btn-lg"
                  onClick={handleBook}
                >
                  Book now →
                </button>
              ) : (
                <button className="btn btn-full btn-lg" disabled style={{ opacity: 0.4, border: '1.5px solid var(--border)', borderRadius: 'var(--radius-sm)', color: 'var(--muted)' }}>
                  Currently unavailable
                </button>
              )}

              <p className="booking-panel__note">
                Free cancellation up to 24h before pickup
              </p>

              <div className="booking-panel__trust">
                {['🛡️ Full insurance available', '🔑 Keyless pickup', '24/7 roadside support'].map(t => (
                  <div key={t} className="booking-panel__trust-item text-xs text-muted">{t}</div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}
