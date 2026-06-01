import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import StatCard from '../components/StatCard';
import BookingTable from '../components/BookingTable';
import { MOCK_BOOKINGS, CARS } from '../api/cars';
import './Dashboard.css';

const activeBooking = MOCK_BOOKINGS.find(b => b.status === 'active');
const activeCar = activeBooking ? CARS.find(c => c.id === activeBooking.carId) : null;

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const totalRentals  = MOCK_BOOKINGS.length;
  const daysDriven    = MOCK_BOOKINGS.reduce((s, b) => s + b.days, 0);
  const amountSpent   = MOCK_BOOKINGS.reduce((s, b) => s + b.total, 0);

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <div className="dashboard-page">
      <Navbar />
      <main className="dashboard-main">
        <div className="container">

          {/* ── GREETING ─────────────────────────────────────── */}
          <div className="dash-greeting page-enter">
            <div>
              <p className="label-caps">Dashboard</p>
              <h1 className="display-lg dash-greeting__name">
                Welcome back, {user?.name || 'Driver'} 👋
              </h1>
              <p className="text-muted text-sm" style={{ marginTop: 6 }}>
                Here's a summary of your Zevo activity.
              </p>
            </div>
            <div className="dash-greeting__actions">
              <Link to="/cars" className="btn btn-primary">Browse cars</Link>
              <button className="btn btn-outline" onClick={handleLogout}>Sign out</button>
            </div>
          </div>

          {/* ── STAT CARDS ───────────────────────────────────── */}
          <div className="dash-stats anim-fade-up anim-delay-1">
            <StatCard icon="🚗" label="Total Rentals"  value={totalRentals} sub="+1 this month" accent />
            <StatCard icon="📅" label="Days Driven"    value={daysDriven} />
            <StatCard icon="💰" label="Amount Spent"   value={`₹${amountSpent.toLocaleString()}`} />
            <StatCard icon="⭐" label="Avg Rating Given" value="4.9" />
          </div>

          {/* ── ACTIVE RENTAL ────────────────────────────────── */}
          {activeBooking && activeCar && (
            <div className="dash-active anim-fade-up anim-delay-2">
              <div className="dash-active__header">
                <div>
                  <p className="label-caps" style={{ color: 'var(--amber)' }}>Currently Active</p>
                  <h2 className="display-md">Your rental in progress</h2>
                </div>
                <span className="badge badge-amber">Active</span>
              </div>

              <div className="dash-active__card">
                <div className="dash-active__car-img">
                  <img src={activeCar.images[0]} alt={activeCar.name} />
                </div>
                <div className="dash-active__info">
                  <h3 className="dash-active__car-name">{activeCar.name}</h3>
                  <p className="text-muted text-sm">{activeCar.type} · {activeCar.fuel}</p>
                  <div className="dash-active__meta">
                    <div className="dash-active__meta-item">
                      <span className="label-caps">Booking ID</span>
                      <span className="dash-active__meta-val">{activeBooking.id}</span>
                    </div>
                    <div className="dash-active__meta-item">
                      <span className="label-caps">Pickup</span>
                      <span className="dash-active__meta-val">{activeBooking.pickupDate}</span>
                    </div>
                    <div className="dash-active__meta-item">
                      <span className="label-caps">Return</span>
                      <span className="dash-active__meta-val">{activeBooking.dropDate}</span>
                    </div>
                    <div className="dash-active__meta-item">
                      <span className="label-caps">Location</span>
                      <span className="dash-active__meta-val">{activeBooking.location}</span>
                    </div>
                  </div>
                  <div className="dash-active__total">
                    Total: <span>₹{activeBooking.total.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ── BOOKING HISTORY ──────────────────────────────── */}
          <div className="dash-history anim-fade-up anim-delay-3">
            <div className="dash-section-header">
              <div>
                <p className="label-caps">History</p>
                <h2 className="display-md">Booking history</h2>
              </div>
              <Link to="/cars" className="btn btn-outline btn-sm">Book a new trip →</Link>
            </div>
            <BookingTable bookings={MOCK_BOOKINGS} />
          </div>

        </div>
      </main>
      <Footer />
    </div>
  );
}
