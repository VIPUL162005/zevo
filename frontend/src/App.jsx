import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { BookingProvider } from './context/BookingContext';

import Landing      from './pages/Landing';
import Login        from './pages/Login';
import Dashboard    from './pages/Dashboard';
import Cars         from './pages/Cars';
import CarDetail    from './pages/CarDetail';
import BookDates    from './pages/BookDates';
import Summary      from './pages/Summary';
import Payment      from './pages/Payment';
import Confirmation from './pages/Confirmation';

// Protected route — redirects to /login if not authenticated
function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return (
    <div style={{
      minHeight: '100vh', display: 'flex',
      alignItems: 'center', justifyContent: 'center'
    }}>
      <span className="spinner" style={{ width: 36, height: 36, borderWidth: 3 }} />
    </div>
  );
  return user ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <BookingProvider>
          <Routes>
            {/* Public */}
            <Route path="/"        element={<Landing />} />
            <Route path="/login"   element={<Login />} />
            <Route path="/register" element={<Login />} />
            <Route path="/cars"    element={<Cars />} />
            <Route path="/cars/:id" element={<CarDetail />} />

            {/* Protected — require auth */}
            <Route path="/cars/:id/book" element={
              <ProtectedRoute><BookDates /></ProtectedRoute>
            }/>
            <Route path="/checkout/summary" element={
              <ProtectedRoute><Summary /></ProtectedRoute>
            }/>
            <Route path="/checkout/payment" element={
              <ProtectedRoute><Payment /></ProtectedRoute>
            }/>
            <Route path="/bookings/:id/success" element={
              <ProtectedRoute><Confirmation /></ProtectedRoute>
            }/>
            <Route path="/dashboard" element={
              <ProtectedRoute><Dashboard /></ProtectedRoute>
            }/>

            {/* Catch-all */}
            <Route path="*" element={
              <div style={{
                minHeight: '100vh', display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center', gap: 16
              }}>
                <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '4rem', color: 'var(--amber)' }}>404</h1>
                <p style={{ color: 'var(--muted)' }}>Page not found.</p>
                <a href="/" className="btn btn-primary">Go home</a>
              </div>
            }/>
          </Routes>
        </BookingProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
