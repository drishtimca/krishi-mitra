import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { UserPlus, Search, Edit2, Trash2 } from 'lucide-react';

export default function Farmers() {
  const { user } = useAuth();
  const [farmers, setFarmers] = useState([]);
  const [search, setSearch] = useState('');
  const [stateFilter, setStateFilter] = useState('All');
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ name: '', mobileNumber: '', state: '', region: '' });
  const [msg, setMsg] = useState('');

  const loadFarmers = async () => {
    try {
      const { data } = await api.get('/farmers', { params: { search, state: stateFilter } });
      setFarmers(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (user) loadFarmers();
  }, [user, search, stateFilter]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/farmers/${editingId}`, form);
        setMsg('Farmer record updated!');
      } else {
        await api.post('/farmers', form);
        setMsg('Farmer record added!');
      }
      setForm({ name: '', mobileNumber: '', state: '', region: '' });
      setEditingId(null);
      setTimeout(() => setMsg(''), 3000);
      loadFarmers();
    } catch (err) {
      alert(err.response?.data?.message || 'Error saving farmer');
    }
  };

  const handleEdit = (f) => {
    setEditingId(f._id);
    setForm({ name: f.name, mobileNumber: f.mobileNumber, state: f.state, region: f.region });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this farmer record?')) return;
    try {
      await api.delete(`/farmers/${id}`);
      loadFarmers();
    } catch (err) {
      console.error(err);
    }
  };

  if (!user) {
    return (
      <section className="page-section">
        <div className="container" style={{ textAlign: 'center', padding: '60px 20px' }}>
          <h2>Please login to manage farmer records</h2>
          <Link to="/auth" className="btn btn-primary" style={{ marginTop: 14 }}>Login</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="page-section">
      <div className="container">
        <div className="page-header">
          <div>
            <h1>Farmer Management</h1>
            <p>Add, update, search, and manage farmer profiles by state and region</p>
          </div>
        </div>

        {msg && <div className="alert alert-success">{msg}</div>}

        <div className="card" style={{ marginBottom: 24 }}>
          <h3 style={{ marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
            <UserPlus size={19} color="var(--primary)" /> {editingId ? 'Update Farmer Record' : 'Add New Farmer'}
          </h3>
          <form onSubmit={handleSubmit} className="grid-2" style={{ gap: 12 }}>
            <div className="form-group">
              <label>Farmer Name</label>
              <input className="input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Mahesh Patel" />
            </div>
            <div className="form-group">
              <label>Mobile Number</label>
              <input className="input" required value={form.mobileNumber} onChange={(e) => setForm({ ...form, mobileNumber: e.target.value })} placeholder="e.g. 9876543210" />
            </div>
            <div className="form-group">
              <label>State</label>
              <input className="input" required value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} placeholder="e.g. Madhya Pradesh" />
            </div>
            <div className="form-group">
              <label>Region / District</label>
              <input className="input" required value={form.region} onChange={(e) => setForm({ ...form, region: e.target.value })} placeholder="e.g. Malwa / Indore" />
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button className="btn btn-primary">{editingId ? 'Update Farmer' : 'Add Farmer'}</button>
              {editingId && (
                <button type="button" className="btn btn-outline" onClick={() => { setEditingId(null); setForm({ name: '', mobileNumber: '', state: '', region: '' }); }}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="filter-bar">
          <div style={{ position: 'relative', flex: 1, minWidth: 220 }}>
            <Search size={17} style={{ position: 'absolute', left: 12, top: 13, color: 'var(--text-muted)' }} />
            <input className="input" style={{ paddingLeft: 36 }} placeholder="Search by name, mobile, or region..." value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <input className="input" style={{ width: 200 }} placeholder="Filter by State (or All)" value={stateFilter === 'All' ? '' : stateFilter} onChange={(e) => setStateFilter(e.target.value || 'All')} />
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Mobile</th>
                <th>State</th>
                <th>Region / District</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {farmers.length === 0 ? (
                <tr><td colSpan={5} style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No farmer records yet. Add one above!</td></tr>
              ) : (
                farmers.map((f) => (
                  <tr key={f._id}>
                    <td><strong>{f.name}</strong></td>
                    <td>{f.mobileNumber}</td>
                    <td>{f.state}</td>
                    <td>{f.region}</td>
                    <td style={{ display: 'flex', gap: 8 }}>
                      <button onClick={() => handleEdit(f)} className="btn btn-outline btn-sm"><Edit2 size={14} /></button>
                      <button onClick={() => handleDelete(f._id)} className="btn btn-danger btn-sm"><Trash2 size={14} /></button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

