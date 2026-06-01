import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Login.css';

export default function Login() {
  const location = useLocation();
  const isRegister = location.pathname === '/register';
  const [tab, setTab] = useState(isRegister ? 'register' : 'login');
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const update = (k, v) => {
    setForm(f => ({ ...f, [k]: v }));
    setErrors(e => ({ ...e, [k]: '' }));
  };

  const validate = () => {
    const e = {};
    if (tab === 'register' && !form.name.trim()) e.name = 'Name is required';
    if (!form.email.includes('@')) e.email = 'Enter a valid email';
    if (form.password.length < 6) e.password = 'Password must be at least 6 characters';
    if (tab === 'register' && form.password !== form.confirm) e.confirm = 'Passwords do not match';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 800)); // simulate API
    if (tab === 'login') {
      login({ email: form.email, name: form.email.split('@')[0] });
    } else {
      register({ email: form.email, name: form.name });
    }
    setLoading(false);
    navigate('/dashboard');
  };

  return (
    <div className="auth-page">
      {/* Left panel */}
      <div className="auth-panel">
        <div className="auth-panel__content">
          <Link to="/" className="auth-logo">
            <svg width="28" height="22" viewBox="0 0 28 22" fill="none">
              <path d="M4 11L10 2H18L24 11" stroke="#E8A020" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M24 11L18 20H10L4 11" stroke="#E8A020" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.5"/>
            </svg>
            <span>ZEVO</span>
          </Link>
          <h2 className="auth-panel__headline display-lg">Drive your<br/>day, every<br/>day.</h2>
          <p className="auth-panel__sub">Premium cars. Instant booking.<br/>No friction.</p>

          <div className="auth-panel__features">
            {['200+ verified vehicles', 'Instant confirmation', 'Free cancellation', '24/7 support'].map(f => (
              <div key={f} className="auth-panel__feature">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#E8A020" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                {f}
              </div>
            ))}
          </div>
        </div>
        <div className="auth-panel__overlay" />
        <img
          src="https://images.unsplash.com/photo-1606611013016-969c19ba27bb?w=900&q=80"
          alt="Car silhouette"
          className="auth-panel__img"
        />
      </div>

      {/* Right form */}
      <div className="auth-form-wrap">
        <div className="auth-form-inner page-enter">
          {/* Tab toggle */}
          <div className="auth-tabs">
            <button
              className={`auth-tab ${tab === 'login' ? 'auth-tab--active' : ''}`}
              onClick={() => setTab('login')}
              id="tab-login"
            >
              Sign in
            </button>
            <button
              className={`auth-tab ${tab === 'register' ? 'auth-tab--active' : ''}`}
              onClick={() => setTab('register')}
              id="tab-register"
            >
              Create account
            </button>
          </div>

          <div className="auth-form-title">
            <h1 className="display-md">
              {tab === 'login' ? 'Welcome back' : 'Join Zevo'}
            </h1>
            <p className="text-muted text-sm" style={{ marginTop: 6 }}>
              {tab === 'login'
                ? 'Sign in to manage your bookings'
                : 'Create your account in seconds'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form" noValidate>
            {tab === 'register' && (
              <div className="form-group">
                <label className="form-label" htmlFor="reg-name">Full name</label>
                <input
                  id="reg-name"
                  type="text"
                  className={`input ${errors.name ? 'input-error' : ''}`}
                  placeholder="Arjun Mehta"
                  value={form.name}
                  onChange={e => update('name', e.target.value)}
                  autoComplete="name"
                />
                {errors.name && <span className="field-error">{errors.name}</span>}
              </div>
            )}

            <div className="form-group">
              <label className="form-label" htmlFor="auth-email">Email address</label>
              <input
                id="auth-email"
                type="email"
                className={`input ${errors.email ? 'input-error' : ''}`}
                placeholder="you@example.com"
                value={form.email}
                onChange={e => update('email', e.target.value)}
                autoComplete="email"
              />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="auth-password">Password</label>
              <input
                id="auth-password"
                type="password"
                className={`input ${errors.password ? 'input-error' : ''}`}
                placeholder="Min 6 characters"
                value={form.password}
                onChange={e => update('password', e.target.value)}
                autoComplete={tab === 'login' ? 'current-password' : 'new-password'}
              />
              {errors.password && <span className="field-error">{errors.password}</span>}
            </div>

            {tab === 'register' && (
              <div className="form-group">
                <label className="form-label" htmlFor="auth-confirm">Confirm password</label>
                <input
                  id="auth-confirm"
                  type="password"
                  className={`input ${errors.confirm ? 'input-error' : ''}`}
                  placeholder="Repeat password"
                  value={form.confirm}
                  onChange={e => update('confirm', e.target.value)}
                  autoComplete="new-password"
                />
                {errors.confirm && <span className="field-error">{errors.confirm}</span>}
              </div>
            )}

            <button
              id="auth-submit"
              type="submit"
              className="btn btn-primary btn-full btn-lg"
              disabled={loading}
            >
              {loading
                ? <><span className="spinner" /> {tab === 'login' ? 'Signing in…' : 'Creating account…'}</>
                : tab === 'login' ? 'Sign in' : 'Create account'
              }
            </button>
          </form>

          <p className="auth-switch">
            {tab === 'login'
              ? <>Don't have an account? <button className="auth-switch-btn" onClick={() => setTab('register')}>Create one →</button></>
              : <>Already have an account? <button className="auth-switch-btn" onClick={() => setTab('login')}>Sign in →</button></>
            }
          </p>
        </div>
      </div>
    </div>
  );
}
