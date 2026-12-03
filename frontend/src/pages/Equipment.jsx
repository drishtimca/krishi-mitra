import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { Tractor, Plus, Phone, MapPin } from 'lucide-react';

export default function Equipment() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [type, setType] = useState('All');
  const [showForm, setShowForm] = useState(false);
  const [msg, setMsg] = useState('');
  const [form, setForm] = useState({
    name: '',
    type: 'Tractor',
    pricePerDay: '',
    location: '',
    contactPhone: '',
    description: '',
  });

  const loadItems = async () => {
    try {
      const { data } = await api.get('/equipment', { params: { type } });
      setItems(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadItems();
  }, [type]);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!user) return navigate('/auth');
    try {
      await api.post('/equipment', form);
      setShowForm(false);
      setForm({ name: '', type: 'Tractor', pricePerDay: '', location: '', contactPhone: '', description: '' });
      setMsg('Equipment listed for rent!');
      setTimeout(() => setMsg(''), 3000);
      loadItems();
    } catch (err) {
      alert(err.response?.data?.message || 'Error adding equipment');
    }
  };

  const handleBook = async (id, name) => {
    if (!user) return navigate('/auth');
    try {
      await api.put(`/equipment/${id}/book`);
      setMsg(`Successfully booked ${name}! Owner will contact you.`);
      setTimeout(() => setMsg(''), 4000);
      loadItems();
    } catch (err) {
      alert(err.response?.data?.message || 'Booking failed');
    }
  };

  return (
    <section className="page-section">
      <div className="container">
        <div className="page-header">
          <div>
            <h1>Farm Equipment Rental</h1>
            <p>Rent tractors, rotavators, harvesters & sprayers at affordable daily rates</p>
          </div>
          <button onClick={() => (user ? setShowForm(!showForm) : navigate('/auth'))} className="btn btn-primary">
            <Plus size={18} /> {showForm ? 'Close' : 'List Equipment'}
          </button>
        </div>

        {msg && <div className="alert alert-success">{msg}</div>}

        {showForm && (
          <div className="card" style={{ marginBottom: 24 }}>
            <h3 style={{ marginBottom: 12 }}>List Equipment for Rent</h3>
            <form onSubmit={handleCreate} className="grid-2" style={{ gap: 12 }}>
              <div className="form-group">
                <label>Equipment Name</label>
                <input className="input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. John Deere 5050D Tractor" />
              </div>
              <div className="form-group">
                <label>Type</label>
                <select className="select" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                  <option value="Tractor">Tractor</option>
                  <option value="Harvester">Harvester</option>
                  <option value="Rotavator">Rotavator</option>
                  <option value="Sprayer">Sprayer</option>
                  <option value="Seeder">Seeder</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label>Rent per Day (₹)</label>
                <input className="input" type="number" required value={form.pricePerDay} onChange={(e) => setForm({ ...form, pricePerDay: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Location</label>
                <input className="input" required value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Contact Phone</label>
                <input className="input" value={form.contactPhone} onChange={(e) => setForm({ ...form, contactPhone: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Description</label>
                <input className="input" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </div>
              <div>
                <button className="btn btn-primary">Publish Equipment</button>
              </div>
            </form>
          </div>
        )}

        <div className="filter-bar">
          <select className="select" style={{ width: 220 }} value={type} onChange={(e) => setType(e.target.value)}>
            <option value="All">All Equipment Types</option>
            <option value="Tractor">Tractor</option>
            <option value="Harvester">Harvester</option>
            <option value="Rotavator">Rotavator</option>
            <option value="Sprayer">Sprayer</option>
            <option value="Seeder">Seeder</option>
          </select>
        </div>

        <div className="grid-3">
          {items.map((item) => (
            <div key={item._id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="badge"><Tractor size={14} /> {item.type}</span>
                <span className={`badge ${item.available ? '' : 'badge-red'}`}>
                  {item.available ? 'Available' : 'Booked'}
                </span>
              </div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>{item.name}</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', flex: 1 }}>{item.description}</p>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                <MapPin size={14} style={{ verticalAlign: 'middle' }} /> {item.location} • Owner: {item.ownerName}
                {item.contactPhone && (
                  <div style={{ marginTop: 4 }}><Phone size={14} style={{ verticalAlign: 'middle' }} /> {item.contactPhone}</div>
                )}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8, paddingTop: 12, borderTop: '1px solid var(--border)' }}>
                <div>
                  <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--primary)' }}>₹{item.pricePerDay}</span>
                  <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}> / day</span>
                </div>
                <button
                  disabled={!item.available}
                  onClick={() => handleBook(item._id, item.name)}
                  className="btn btn-primary btn-sm"
                >
                  {item.available ? 'Book Now' : 'Unavailable'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

