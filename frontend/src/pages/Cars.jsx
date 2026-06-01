import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CarCard from '../components/CarCard';
import SearchBar from '../components/SearchBar';
import { CARS } from '../api/cars';
import './Cars.css';

const CAR_TYPES  = ['All', 'Sedan', 'SUV', 'Electric', 'Luxury SUV', 'MPV'];
const FUELS      = ['All', 'Petrol', 'Diesel', 'Electric'];
const TRANS      = ['All', 'Automatic', 'Manual'];
const SEATS_OPTS = ['Any', '5', '7', '8+'];

export default function Cars() {
  const [searchParams] = useSearchParams();

  const [type,     setType]     = useState(searchParams.get('type') || 'All');
  const [fuel,     setFuel]     = useState('All');
  const [trans,    setTrans]    = useState('All');
  const [seats,    setSeats]    = useState('Any');
  const [maxPrice, setMaxPrice] = useState(8000);
  const [avail,    setAvail]    = useState(false);
  const [sort,       setSort]       = useState('recommended');
  const [sideOpen,   setSideOpen]   = useState(false);   // mobile drawer
  const [filtersOpen, setFiltersOpen] = useState(true);  // desktop collapse

  const filtered = useMemo(() => {
    let list = [...CARS];
    if (type  !== 'All')  list = list.filter(c => c.type === type);
    if (fuel  !== 'All')  list = list.filter(c => c.fuel === fuel);
    if (trans !== 'All')  list = list.filter(c => c.transmission === trans);
    if (avail)            list = list.filter(c => c.available);
    if (seats !== 'Any')  list = list.filter(c => seats === '8+' ? c.seats >= 8 : c.seats === parseInt(seats));
    list = list.filter(c => c.pricePerDay <= maxPrice);

    if (sort === 'price-asc')  list.sort((a, b) => a.pricePerDay - b.pricePerDay);
    if (sort === 'price-desc') list.sort((a, b) => b.pricePerDay - a.pricePerDay);
    if (sort === 'rating')     list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [type, fuel, trans, seats, maxPrice, avail, sort]);

  const resetFilters = () => {
    setType('All'); setFuel('All'); setTrans('All');
    setSeats('Any'); setMaxPrice(8000); setAvail(false);
  };

  return (
    <div className="cars-page">
      <Navbar />

      {/* ── PAGE HEADER ──────────────────────────────────────── */}
      <div className="cars-hero">
        <div className="container">
          <p className="label-caps">Fleet</p>
          <h1 className="display-lg cars-hero__title">Browse our fleet</h1>
          <p className="text-muted" style={{ marginTop: 8, marginBottom: 28 }}>
            {CARS.length} vehicles across 6 cities. Ready to book instantly.
          </p>
          <SearchBar compact />
        </div>
      </div>

      <div className={`container cars-layout ${filtersOpen ? '' : 'cars-layout--collapsed'}`}>

        {/* ── SIDEBAR ──────────────────────────────────────────── */}
        <aside className={`cars-sidebar ${sideOpen ? 'cars-sidebar--open' : ''} ${filtersOpen ? '' : 'cars-sidebar--collapsed'}`}>
          <div className="sidebar-header">
            <span className="label-caps">Filters</span>
            <div className="sidebar-header-actions">
              <button className="btn btn-ghost btn-sm" onClick={resetFilters}>Reset</button>
              {/* Close button — mobile */}
              <button
                className="btn btn-ghost btn-sm sidebar-close-btn"
                onClick={() => setSideOpen(false)}
                aria-label="Close filters"
              >✕</button>
            </div>
          </div>

          {/* Car type */}
          <div className="sidebar-section">
            <p className="sidebar-label">Car type</p>
            <div className="sidebar-checks">
              {CAR_TYPES.map(t => (
                <label key={t} className={`check-chip ${type === t ? 'check-chip--active' : ''}`}>
                  <input type="radio" name="type" value={t} checked={type === t} onChange={() => setType(t)} hidden />
                  {t}
                </label>
              ))}
            </div>
          </div>

          {/* Fuel */}
          <div className="sidebar-section">
            <p className="sidebar-label">Fuel type</p>
            <div className="sidebar-checks">
              {FUELS.map(f => (
                <label key={f} className={`check-chip ${fuel === f ? 'check-chip--active' : ''}`}>
                  <input type="radio" name="fuel" value={f} checked={fuel === f} onChange={() => setFuel(f)} hidden />
                  {f}
                </label>
              ))}
            </div>
          </div>

          {/* Transmission */}
          <div className="sidebar-section">
            <p className="sidebar-label">Transmission</p>
            <div className="sidebar-checks">
              {TRANS.map(t => (
                <label key={t} className={`check-chip ${trans === t ? 'check-chip--active' : ''}`}>
                  <input type="radio" name="trans" value={t} checked={trans === t} onChange={() => setTrans(t)} hidden />
                  {t}
                </label>
              ))}
            </div>
          </div>

          {/* Seats */}
          <div className="sidebar-section">
            <p className="sidebar-label">Seats</p>
            <div className="sidebar-checks">
              {SEATS_OPTS.map(s => (
                <label key={s} className={`check-chip ${seats === s ? 'check-chip--active' : ''}`}>
                  <input type="radio" name="seats" value={s} checked={seats === s} onChange={() => setSeats(s)} hidden />
                  {s}
                </label>
              ))}
            </div>
          </div>

          {/* Price range */}
          <div className="sidebar-section">
            <p className="sidebar-label">Max price/day — <span className="text-amber">₹{maxPrice.toLocaleString()}</span></p>
            <input
              type="range"
              min={1000}
              max={8000}
              step={200}
              value={maxPrice}
              onChange={e => setMaxPrice(Number(e.target.value))}
              className="price-slider"
              id="price-slider"
            />
            <div className="price-slider-labels">
              <span>₹1,000</span><span>₹8,000</span>
            </div>
          </div>

          {/* Availability toggle */}
          <div className="sidebar-section sidebar-avail">
            <span className="sidebar-label">Available only</span>
            <div
              className={`addon-toggle ${avail ? 'addon-toggle--on' : ''}`}
              onClick={() => setAvail(a => !a)}
              style={{ cursor: 'pointer' }}
            >
              <div className="addon-toggle-thumb" />
            </div>
          </div>
        </aside>

        {/* ── MAIN GRID ──────────────────────────────────────── */}
        <div className="cars-grid-wrap">
          {/* Sort bar */}
          <div className="sort-bar">
            <div className="sort-bar__left">
              {/* Desktop collapse toggle */}
              <button
                id="filter-toggle-desktop"
                className="btn btn-outline btn-sm"
                onClick={() => setFiltersOpen(o => !o)}
                aria-label={filtersOpen ? 'Hide filters' : 'Show filters'}
              >
                <span className="filter-toggle-icon">{filtersOpen ? '◀' : '▶'}</span>
                {filtersOpen ? 'Hide filters' : 'Show filters'}
              </button>
              <span className="text-muted text-sm">{filtered.length} vehicle{filtered.length !== 1 ? 's' : ''} found</span>
            </div>
            <div className="sort-bar__right">
              {/* Mobile filter toggle */}
              <button className="btn btn-outline btn-sm filter-toggle" onClick={() => setSideOpen(o => !o)}>
                ⚙ Filters
              </button>
              <select
                id="sort-select"
                className="sort-select"
                value={sort}
                onChange={e => setSort(e.target.value)}
              >
                <option value="recommended">Recommended</option>
                <option value="price-asc">Price: Low → High</option>
                <option value="price-desc">Price: High → Low</option>
                <option value="rating">Highest rated</option>
              </select>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="cars-empty">
              <span>🚗</span>
              <h3>No vehicles match your filters</h3>
              <p className="text-muted text-sm">Try adjusting your filters or resetting them.</p>
              <button className="btn btn-primary" onClick={resetFilters}>Reset filters</button>
            </div>
          ) : (
            <div className="cars-grid">
              {filtered.map((car, i) => (
                <div key={car.id} className="anim-fade-up" style={{ animationDelay: `${i * 0.05}s` }}>
                  <CarCard car={car} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
