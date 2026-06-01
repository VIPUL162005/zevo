import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SearchBar from '../components/SearchBar';
import CarCard from '../components/CarCard';
import { CARS } from '../api/cars';
import './Landing.css';

const FEATURED = CARS.slice(0, 6);

const WHY_ITEMS = [
  { icon: '⚡', title: 'Instant Booking', desc: 'Confirmed in seconds. No waiting, no callbacks, no friction.' },
  { icon: '🛡️', title: 'Full Insurance',  desc: 'Every car is covered. Zero excess on Zevo-verified rentals.' },
  { icon: '🚗', title: '200+ Vehicles',   desc: 'Hatchbacks to hypercars. We have the right car for every trip.' },
  { icon: '🔄', title: 'Free Cancellation', desc: 'Plans change. Cancel up to 24 hours before pickup, no charge.' },
];

const TRUST_ITEMS = [
  { value: '200+', label: 'Vehicles' },
  { value: '50K+', label: 'Happy Drivers' },
  { value: '6',    label: 'Cities' },
  { value: '4.9★', label: 'Avg Rating' },
];

export default function Landing() {
  const scrollRef = useRef(null);

  // Auto-scroll the featured strip
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    let raf;
    let pos = 0;
    const scroll = () => {
      pos += 0.4;
      if (pos >= el.scrollWidth / 2) pos = 0;
      el.scrollLeft = pos;
      raf = requestAnimationFrame(scroll);
    };
    raf = requestAnimationFrame(scroll);
    const pause = () => cancelAnimationFrame(raf);
    const resume = () => { raf = requestAnimationFrame(scroll); };
    el.addEventListener('mouseenter', pause);
    el.addEventListener('mouseleave', resume);
    return () => { cancelAnimationFrame(raf); el.removeEventListener('mouseenter', pause); el.removeEventListener('mouseleave', resume); };
  }, []);

  return (
    <div className="landing">
      <Navbar />

      {/* ── HERO ───────────────────────────────────────────────── */}
      <section className="hero geo-bg">
        <div className="hero__gradient" />
        <div className="container hero__inner">
          <div className="hero__content">
            <p className="label-caps anim-fade-up" style={{ color: 'var(--amber)' }}>Premium Car Rentals</p>
            <h1 className="display-xl hero__headline anim-fade-up anim-delay-1">
              Drive the car<br />you deserve.
            </h1>
            <p className="hero__sub anim-fade-up anim-delay-2">
              Instant booking · 200+ vehicles · Free cancellation
            </p>
            <div className="hero__search anim-fade-up anim-delay-3">
              <SearchBar />
            </div>
          </div>
          <div className="hero__visual anim-fade-in anim-delay-2">
            <div className="hero__car-img-wrap">
              <img
                src="https://images.unsplash.com/photo-1555215695-3004980ad54e?w=900&q=80"
                alt="Premium BMW"
                className="hero__car-img"
              />
              <div className="hero__car-badge">
                <span>🔥</span>
                <div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 600 }}>Most booked</div>
                  <div style={{ fontSize: '0.65rem', color: 'var(--muted)' }}>BMW 5 Series</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trust strip */}
        <div className="trust-strip">
          <div className="container trust-strip__inner">
            {TRUST_ITEMS.map(t => (
              <div key={t.label} className="trust-item">
                <span className="trust-item__value">{t.value}</span>
                <span className="trust-item__label">{t.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED CARS ──────────────────────────────────────── */}
      <section className="section featured">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="label-caps">Fleet</p>
              <h2 className="display-lg">Featured vehicles</h2>
            </div>
            <Link to="/cars" className="btn btn-outline">View all cars →</Link>
          </div>
        </div>

        {/* Auto-scrolling strip */}
        <div className="featured__strip-wrap">
          <div className="featured__strip" ref={scrollRef}>
            {[...FEATURED, ...FEATURED].map((car, i) => (
              <div key={`${car.id}-${i}`} className="featured__strip-card">
                <CarCard car={car} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY ZEVO ───────────────────────────────────────────── */}
      <section className="section why-zevo" id="why-zevo">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="label-caps">Why Zevo</p>
              <h2 className="display-lg">Built different.</h2>
            </div>
          </div>
          <div className="why-grid">
            {WHY_ITEMS.map(w => (
              <div key={w.title} className="why-card">
                <div className="why-card__icon">{w.icon}</div>
                <h3 className="why-card__title">{w.title}</h3>
                <p className="why-card__desc">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ─────────────────────────────────────────── */}
      <section className="cta-banner">
        <div className="container cta-banner__inner">
          <div>
            <h2 className="display-md">Ready to drive?</h2>
            <p className="text-muted" style={{ marginTop: 8 }}>Join 50,000+ drivers who trust Zevo for every trip.</p>
          </div>
          <div className="cta-banner__btns">
            <Link to="/register" className="btn btn-primary btn-lg">Create free account</Link>
            <Link to="/cars" className="btn btn-outline btn-lg">Browse cars</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
