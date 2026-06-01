import { Link } from 'react-router-dom';
import './CarCard.css';

const FuelIcon    = () => <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 22V7l8-5 8 5v15"/><path d="M9 22V12h6v10"/></svg>;
const SeatIcon    = () => <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 9V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10c0 1.1.9 2 2 2h3"/><circle cx="16" cy="19" r="2"/><circle cx="9" cy="19" r="2"/><path d="M14 19H11"/><path d="M9 9h10v4H9z"/></svg>;
const GearIcon    = () => <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M19.07 4.93a10 10 0 0 1 1.6 13.4M4.93 19.07a10 10 0 0 1-1.6-13.4M12 2v2M12 20v2M2 12h2M20 12h2"/></svg>;
const StarIcon    = () => <svg width="12" height="12" viewBox="0 0 24 24" fill="#E8A020"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>;

export default function CarCard({ car }) {
  const { id, name, type, seats, fuel, transmission, pricePerDay, rating, reviewCount, available, images } = car;

  return (
    <div className="car-card">
      {/* Image */}
      <div className="car-card__img-wrap">
        <img
          src={images[0]}
          alt={name}
          className="car-card__img"
          loading="lazy"
        />
        <div className={`car-card__badge ${available ? 'badge-available' : 'badge-booked'}`}>
          {available ? 'Available' : 'Booked'}
        </div>
        <div className="car-card__type-tag">{type}</div>
      </div>

      {/* Body */}
      <div className="car-card__body">
        <div className="car-card__header">
          <h3 className="car-card__name">{name}</h3>
          <div className="car-card__price">
            <span className="car-card__price-amount">₹{pricePerDay.toLocaleString()}</span>
            <span className="car-card__price-per">/day</span>
          </div>
        </div>

        {/* Specs row */}
        <div className="car-card__specs">
          <span className="spec-pill"><SeatIcon />{seats} seats</span>
          <span className="spec-pill"><FuelIcon />{fuel}</span>
          <span className="spec-pill"><GearIcon />{transmission}</span>
        </div>

        {/* Rating */}
        <div className="car-card__rating">
          <StarIcon />
          <span className="car-card__rating-val">{rating}</span>
          <span className="car-card__rating-count text-muted text-xs">({reviewCount} reviews)</span>
        </div>

        {/* CTAs */}
        <div className="car-card__ctas">
          <Link to={`/cars/${id}`} className="btn btn-outline btn-sm">View details</Link>
          {available
            ? <Link to={`/cars/${id}/book`} className="btn btn-primary btn-sm">Book now</Link>
            : <button className="btn btn-sm" disabled style={{ opacity: 0.4, cursor: 'not-allowed', color: 'var(--muted)', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-sm)' }}>Unavailable</button>
          }
        </div>
      </div>
    </div>
  );
}
