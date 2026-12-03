import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { Plus, Search, MapPin, ShoppingCart } from 'lucide-react';

export default function Marketplace() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState('');
  const [newProd, setNewProd] = useState({
    name: '',
    category: 'Crops',
    price: '',
    unit: 'kg',
    quantity: '',
    location: '',
    description: '',
  });

  const loadProducts = async () => {
    try {
      const { data } = await api.get('/products', { params: { category, search } });
      setProducts(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadProducts();
  }, [category, search]);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!user) return navigate('/auth');
    try {
      await api.post('/products', newProd);
      setShowForm(false);
      setNewProd({ name: '', category: 'Crops', price: '', unit: 'kg', quantity: '', location: '', description: '' });
      setMessage('Product listed successfully!');
      setTimeout(() => setMessage(''), 3000);
      loadProducts();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to add product');
    }
  };

  const handleBuy = async (prod) => {
    if (!user) return navigate('/auth');
    const qtyStr = prompt(`Enter quantity (${prod.unit}) to buy from ${prod.sellerName}:`, '1');
    if (!qtyStr) return;
    const qty = Number(qtyStr);
    if (isNaN(qty) || qty <= 0) return alert('Enter a valid quantity');
    const address = prompt('Enter delivery address:', user.location || 'India');
    if (!address) return;

    try {
      await api.post('/orders', { productId: prod._id, quantity: qty, shippingAddress: address });
      setMessage(`Order placed for ${qty} ${prod.unit} of ${prod.name}!`);
      setTimeout(() => setMessage(''), 4000);
      loadProducts();
    } catch (err) {
      alert(err.response?.data?.message || 'Order failed');
    }
  };

  return (
    <section className="page-section">
      <div className="container">
        <div className="page-header">
          <div>
            <h1>Farmer Marketplace</h1>
            <p>Buy fresh crops, seeds, fertilizers & organic inputs directly from farmers</p>
          </div>
          <button onClick={() => (user ? setShowForm(!showForm) : navigate('/auth'))} className="btn btn-primary">
            <Plus size={18} /> {showForm ? 'Close Form' : 'Sell Product'}
          </button>
        </div>

        {message && <div className="alert alert-success">{message}</div>}

        {showForm && (
          <div className="card" style={{ marginBottom: 24 }}>
            <h3 style={{ marginBottom: 14 }}>List Your Farm Produce / Input</h3>
            <form onSubmit={handleCreate} className="grid-2" style={{ gap: 14 }}>
              <div className="form-group">
                <label>Product Name</label>
                <input className="input" required value={newProd.name} onChange={(e) => setNewProd({ ...newProd, name: e.target.value })} placeholder="e.g. Organic Wheat" />
              </div>
              <div className="form-group">
                <label>Category</label>
                <select className="select" value={newProd.category} onChange={(e) => setNewProd({ ...newProd, category: e.target.value })}>
                  <option value="Crops">Crops</option>
                  <option value="Seeds">Seeds</option>
                  <option value="Fertilizers">Fertilizers</option>
                  <option value="Pesticides">Pesticides</option>
                  <option value="Organic">Organic</option>
                </select>
              </div>
              <div className="form-group">
                <label>Price (₹)</label>
                <input className="input" type="number" required value={newProd.price} onChange={(e) => setNewProd({ ...newProd, price: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Unit (kg, quintal, packet, litre)</label>
                <input className="input" required value={newProd.unit} onChange={(e) => setNewProd({ ...newProd, unit: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Available Quantity</label>
                <input className="input" type="number" required value={newProd.quantity} onChange={(e) => setNewProd({ ...newProd, quantity: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Location</label>
                <input className="input" value={newProd.location} onChange={(e) => setNewProd({ ...newProd, location: e.target.value })} placeholder="e.g. Indore, MP" />
              </div>
              <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                <label>Description</label>
                <textarea className="textarea" rows={2} value={newProd.description} onChange={(e) => setNewProd({ ...newProd, description: e.target.value })} />
              </div>
              <div>
                <button className="btn btn-primary">Publish Listing</button>
              </div>
            </form>
          </div>
        )}

        <div className="filter-bar">
          <div style={{ position: 'relative', flex: 1, minWidth: 220 }}>
            <Search size={17} style={{ position: 'absolute', left: 12, top: 13, color: 'var(--text-muted)' }} />
            <input
              className="input"
              style={{ paddingLeft: 36 }}
              placeholder="Search crops, seeds, fertilizers..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select className="select" style={{ width: 190 }} value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="All">All Categories</option>
            <option value="Crops">Crops</option>
            <option value="Seeds">Seeds</option>
            <option value="Fertilizers">Fertilizers</option>
            <option value="Pesticides">Pesticides</option>
            <option value="Organic">Organic</option>
          </select>
        </div>

        <div className="grid-3">
          {products.map((p) => (
            <div key={p._id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="badge">{p.category}</span>
                <span className={`badge ${p.inStock && p.quantity > 0 ? '' : 'badge-red'}`}>
                  {p.inStock && p.quantity > 0 ? `${p.quantity} ${p.unit} left` : 'Out of Stock'}
                </span>
              </div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>{p.name}</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', flex: 1 }}>{p.description || 'Quality farm product'}</p>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 5 }}>
                <MapPin size={14} /> {p.location} • Seller: {p.sellerName}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8, paddingTop: 12, borderTop: '1px solid var(--border)' }}>
                <div>
                  <span style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--primary)' }}>₹{p.price}</span>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}> / {p.unit}</span>
                </div>
                <button
                  disabled={!p.inStock || p.quantity <= 0}
                  onClick={() => handleBuy(p)}
                  className="btn btn-primary btn-sm"
                >
                  <ShoppingCart size={15} /> Buy Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

