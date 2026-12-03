import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { Package, ShoppingCart, UserCheck } from 'lucide-react';

export default function Dashboard() {
  const { user, updateUserLocal } = useAuth();
  const [myProducts, setMyProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({
    totalRegisteredFarmers: 0,
    totalCrops: 0,
    activeCrops: 0,
    totalCultivatedLand: 0,
    recentActivities: [],
  });
  const [profile, setProfile] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    location: user?.location || '',
    farmSize: user?.farmSize || '',
    primaryCrops: user?.primaryCrops || '',
  });
  const [msg, setMsg] = useState('');

  const fetchData = async () => {
    try {
      const [prodRes, ordRes, statsRes] = await Promise.all([
        api.get('/products/mine'),
        api.get('/orders/mine'),
        api.get('/dashboard/stats'),
      ]);
      setMyProducts(prodRes.data);
      setOrders(ordRes.data);
      setStats(statsRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (user) fetchData();
  }, [user]);

  const handleProfileSave = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.put('/auth/profile', profile);
      updateUserLocal(data);
      setMsg('Profile updated successfully!');
      setTimeout(() => setMsg(''), 3000);
    } catch (err) {
      console.error(err);
    }
  };

  const handleStatusChange = async (orderId, status) => {
    try {
      await api.put(`/orders/${orderId}/status`, { status });
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteProduct = async (id) => {
    try {
      await api.delete(`/products/${id}`);
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  if (!user) {
    return (
      <section className="page-section">
        <div className="container" style={{ textAlign: 'center', padding: '60px 20px' }}>
          <h2>Please login to view your dashboard</h2>
          <Link to="/auth" className="btn btn-primary" style={{ marginTop: 16 }}>Go to Login</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="page-section">
      <div className="container">
        <div className="page-header">
          <div>
            <h1>Namaste, {user.name}</h1>
            <p>Role: <strong style={{ textTransform: 'capitalize' }}>{user.role}</strong> • {user.location || 'India'}</p>
          </div>
          <Link to="/marketplace" className="btn btn-primary">Go to Marketplace</Link>
        </div>

        <div className="grid-3" style={{ marginBottom: 28 }}>
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--primary)', marginBottom: 6 }}>
              <UserCheck size={22} /> <strong>Registered Farmers</strong>
            </div>
            <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>{stats.totalRegisteredFarmers}</h2>
          </div>
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--primary)', marginBottom: 6 }}>
              <Package size={22} /> <strong>Total / Active Crops</strong>
            </div>
            <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>{stats.totalCrops} / {stats.activeCrops}</h2>
          </div>
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--accent)', marginBottom: 6 }}>
              <ShoppingCart size={22} /> <strong>Cultivated Land</strong>
            </div>
            <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>{stats.totalCultivatedLand} Acres</h2>
          </div>
        </div>

        <div className="grid-2">
          <div className="card">
            <h2 style={{ marginBottom: 14, fontSize: '1.2rem' }}>Profile Details</h2>
            {msg && <div className="alert alert-success">{msg}</div>}
            <form onSubmit={handleProfileSave}>
              <div className="form-group">
                <label>Name</label>
                <input className="input" value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input className="input" value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Location</label>
                <input className="input" value={profile.location} onChange={(e) => setProfile({ ...profile, location: e.target.value })} />
              </div>
              {user.role === 'farmer' && (
                <>
                  <div className="form-group">
                    <label>Farm Size</label>
                    <input className="input" value={profile.farmSize} onChange={(e) => setProfile({ ...profile, farmSize: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label>Primary Crops</label>
                    <input className="input" value={profile.primaryCrops} onChange={(e) => setProfile({ ...profile, primaryCrops: e.target.value })} />
                  </div>
                </>
              )}
              <button className="btn btn-primary">Save Profile</button>
            </form>
          </div>

          <div className="card">
            <h2 style={{ marginBottom: 14, fontSize: '1.2rem' }}>My Marketplace Listings</h2>
            {myProducts.length === 0 ? (
              <p style={{ color: 'var(--text-muted)' }}>No listings yet. Add products from the Marketplace page.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {myProducts.map((p) => (
                  <div key={p._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 12, border: '1px solid var(--border)', borderRadius: 10 }}>
                    <div>
                      <strong>{p.name}</strong>
                      <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                        ₹{p.price}/{p.unit} • Stock: {p.quantity} {p.unit}
                      </div>
                    </div>
                    <button onClick={() => handleDeleteProduct(p._id)} className="btn btn-danger btn-sm">Delete</button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="card" style={{ marginTop: 24 }}>
          <h2 style={{ marginBottom: 14, fontSize: '1.2rem' }}>Recent Orders (Bought & Sold)</h2>
          {orders.length === 0 ? (
            <p style={{ color: 'var(--text-muted)' }}>No orders yet.</p>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Buyer</th>
                    <th>Qty</th>
                    <th>Total</th>
                    <th>Address</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((o) => (
                    <tr key={o._id}>
                      <td><strong>{o.productName}</strong></td>
                      <td>{o.buyerName}</td>
                      <td>{o.quantity}</td>
                      <td>₹{o.totalPrice}</td>
                      <td>{o.shippingAddress}</td>
                      <td>
                        {o.seller === user._id ? (
                          <select
                            className="select"
                            style={{ padding: '5px 8px', width: 'auto' }}
                            value={o.status}
                            onChange={(e) => handleStatusChange(o._id, e.target.value)}
                          >
                            <option value="Pending">Pending</option>
                            <option value="Confirmed">Confirmed</option>
                            <option value="Dispatched">Dispatched</option>
                            <option value="Delivered">Delivered</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        ) : (
                          <span className="badge">{o.status}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

