import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'farmer',
    phone: '',
    location: '',
    farmSize: '',
    primaryCrops: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (isLogin) {
        await login(form.email, form.password);
      } else {
        await register(form);
      }
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="page-section">
      <div className="container" style={{ maxWidth: 480 }}>
        <div className="card">
          <h1 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: 6 }}>
            {isLogin ? 'Welcome Back' : 'Create Farmer Friend Account'}
          </h1>
          <p style={{ color: 'var(--text-muted)', marginBottom: 20, fontSize: '0.92rem' }}>
            {isLogin ? 'Sign in to access your dashboard, listings & orders' : 'Join as a Farmer or Buyer'}
          </p>

          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            {!isLogin && (
              <>
                <div className="form-group">
                  <label>Full Name</label>
                  <input className="input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Ramesh Kumar" />
                </div>
                <div className="form-group">
                  <label>Account Role</label>
                  <select className="select" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                    <option value="farmer">Farmer (Sell Crops, Rent Equipment, Ask Advisory)</option>
                    <option value="buyer">Buyer / Trader (Buy Crops & Produce)</option>
                  </select>
                </div>
              </>
            )}

            <div className="form-group">
              <label>Email Address</label>
              <input className="input" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input className="input" type="password" required minLength={6} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Min 6 characters" />
            </div>

            {!isLogin && (
              <>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="e.g. 9876543210" />
                </div>
                <div className="form-group">
                  <label>Location (City / State)</label>
                  <input className="input" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="e.g. Indore, MP" />
                </div>
                {form.role === 'farmer' && (
                  <div className="grid-2" style={{ gap: 10 }}>
                    <div className="form-group">
                      <label>Farm Size</label>
                      <input className="input" value={form.farmSize} onChange={(e) => setForm({ ...form, farmSize: e.target.value })} placeholder="e.g. 5 Acres" />
                    </div>
                    <div className="form-group">
                      <label>Primary Crops</label>
                      <input className="input" value={form.primaryCrops} onChange={(e) => setForm({ ...form, primaryCrops: e.target.value })} placeholder="Wheat, Tomato" />
                    </div>
                  </div>
                )}
              </>
            )}

            <button className="btn btn-primary" style={{ width: '100%', marginTop: 6 }} disabled={loading}>
              {loading ? 'Please wait...' : isLogin ? 'Login' : 'Register'}
            </button>
          </form>

          {isLogin && (
            <div style={{ marginTop: 16, padding: 12, borderRadius: 10, background: 'var(--surface-alt)', fontSize: '0.83rem', color: 'var(--text-muted)' }}>
              <strong>Demo Accounts (after seeding):</strong><br />
              Farmer: <code>farmer@example.com</code> / <code>password123</code><br />
              Buyer: <code>buyer@example.com</code> / <code>password123</code>
            </div>
          )}

          <p style={{ textAlign: 'center', marginTop: 18, fontSize: '0.9rem' }}>
            {isLogin ? "Don't have an account? " : 'Already have an account? '}
            <button type="button" onClick={() => { setIsLogin(!isLogin); setError(''); }} style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: 700 }}>
              {isLogin ? 'Register here' : 'Login here'}
            </button>
          </p>
        </div>
      </div>
    </section>
  );
}

