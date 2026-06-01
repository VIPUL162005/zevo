import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './SearchBar.css';

const LOCATIONS = ['Bangalore', 'Mumbai', 'Delhi', 'Hyderabad', 'Chennai', 'Pune'];

export default function SearchBar({ onSearch, compact = false }) {
  const navigate = useNavigate();
  const [location, setLocation] = useState('');
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');

  const today = new Date().toISOString().split('T')[0];

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (location) params.set('location', location);
    if (pickup)   params.set('pickup', pickup);
    if (dropoff)  params.set('dropoff', dropoff);
    if (onSearch) onSearch({ location, pickup, dropoff });
    else navigate(`/cars?${params.toString()}`);
  };

  return (
    <form
      className={`search-bar ${compact ? 'search-bar--compact' : ''}`}
      onSubmit={handleSearch}
      id="search-form"
    >
      <div className="search-bar__field">
        <span className="search-bar__icon">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
          </svg>
        </span>
        <select
          id="search-location"
          className="search-bar__input"
          value={location}
          onChange={e => setLocation(e.target.value)}
        >
          <option value="">Where are you going?</option>
          {LOCATIONS.map(l => <option key={l} value={l}>{l}</option>)}
        </select>
      </div>

      <div className="search-bar__divider" />

      <div className="search-bar__field">
        <span className="search-bar__icon">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
          </svg>
        </span>
        <input
          type="date"
          id="search-pickup"
          className="search-bar__input"
          value={pickup}
          min={today}
          onChange={e => setPickup(e.target.value)}
          placeholder="Pick-up date"
        />
      </div>

      <div className="search-bar__divider" />

      <div className="search-bar__field">
        <span className="search-bar__icon">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
          </svg>
        </span>
        <input
          type="date"
          id="search-dropoff"
          className="search-bar__input"
          value={dropoff}
          min={pickup || today}
          onChange={e => setDropoff(e.target.value)}
          placeholder="Drop-off date"
        />
      </div>

      <button type="submit" className="btn btn-primary search-bar__btn" id="search-submit">
        Search cars
      </button>
    </form>
  );
}
