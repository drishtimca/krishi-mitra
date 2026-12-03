import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { Sprout, Search, Edit2, Trash2 } from 'lucide-react';

export default function Crops() {
  const { user } = useAuth();
  const [crops, setCrops] = useState([]);
  const [farmers, setFarmers] = useState([]);
  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [msg, setMsg] = useState('');
  const [form, setForm] = useState({
    farmerId: '',
    cropName: '',
    landAreaAcres: '',
    sowingDate: '',
    expectedHarvestDate: '',
    status: 'Growing',
    notes: '',
  });

  const loadData = async () => {
    try {
      const [cropRes, farmRes] = await Promise.all([
        api.get('/crops', { params: { status: statusFilter, search } }),
        api.get('/farmers'),
      ]);
      setCrops(cropRes.data);
      setFarmers(farmRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (user) loadData();
  }, [user, statusFilter, search]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/crops/${editingId}`, form);
        setMsg('Crop record updated!');
      } else {
        await api.post('/crops', form);
        setMsg('New crop record added!');
      }
      setEditingId(null);
      setForm({ farmerId: '', cropName: '', landAreaAcres: '', sowingDate: '', expectedHarvestDate: '', status: 'Growing', notes: '' });
      setTimeout(() => setMsg(''), 3000);
      loadData();
    } catch (err) {
      alert(err.response?.data?.message || 'Error saving crop');
    }
  };

  const handleEdit = (c) => {
    setEditingId(c._id);
    setForm({
      farmerId: c.farmer || '',
      cropName: c.cropName,
      landAreaAcres: c.landAreaAcres,
      sowingDate: c.sowingDate?.split('T')[0] || '',
      expectedHarvestDate: c.expectedHarvestDate?.split('T')[0] || '',
      status: c.status,
      notes: c.notes || '',
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this crop record?')) return;
    try {
      await api.delete(`/crops/${id}`);
      loadData();
    } catch (err) {
      console.error(err);
    }
  };

  if (!user) {
    return (
      <section className="page-section">
        <div className="container" style={{ textAlign: 'center', padding: '60px 20px' }}>
          <h2>Please login to manage crops & crop history</h2>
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
            <h1>Crop Management & History</h1>
            <p>Track sowing dates, land area in acres, expected harvest & crop lifecycle</p>
          </div>
        </div>

        {msg && <div className="alert alert-success">{msg}</div>}

        <div className="card" style={{ marginBottom: 24 }}>
          <h3 style={{ marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Sprout size={19} color="var(--primary)" /> {editingId ? 'Edit Crop Record' : 'Add New Crop'}
          </h3>
          <form onSubmit={handleSubmit} className="grid-2" style={{ gap: 12 }}>
            <div className="form-group">
              <label>Crop Name</label>
              <input className="input" required value={form.cropName} onChange={(e) => setForm({ ...form, cropName: e.target.value })} placeholder="e.g. Sharbati Wheat" />
            </div>
            <div className="form-group">
              <label>Farmer (Optional)</label>
              <select className="select" value={form.farmerId} onChange={(e) => setForm({ ...form, farmerId: e.target.value })}>
                <option value="">Self ({user.name})</option>
                {farmers.map((f) => (
                  <option key={f._id} value={f._id}>{f.name} ({f.region})</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Land Area (Acres)</label>
              <input className="input" type="number" step="0.1" min="0.1" required value={form.landAreaAcres} onChange={(e) => setForm({ ...form, landAreaAcres: e.target.value })} placeholder="e.g. 4.5" />
            </div>
            <div className="form-group">
              <label>Crop Status</label>
              <select className="select" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                <option value="Planned">Planned</option>
                <option value="Growing">Growing</option>
                <option value="Harvested">Harvested</option>
                <option value="Failed">Failed</option>
              </select>
            </div>
            <div className="form-group">
              <label>Sowing Date</label>
              <input className="input" type="date" required value={form.sowingDate} onChange={(e) => setForm({ ...form, sowingDate: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Expected Harvest Date</label>
              <input className="input" type="date" required value={form.expectedHarvestDate} onChange={(e) => setForm({ ...form, expectedHarvestDate: e.target.value })} />
            </div>
            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
              <label>Notes / Observations</label>
              <input className="input" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Irrigation, seed variety, or fertilizer notes..." />
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button className="btn btn-primary">{editingId ? 'Update Crop' : 'Add Crop'}</button>
              {editingId && (
                <button type="button" className="btn btn-outline" onClick={() => setEditingId(null)}>Cancel</button>
              )}
            </div>
          </form>
        </div>

        <div className="filter-bar">
          <div style={{ position: 'relative', flex: 1, minWidth: 220 }}>
            <Search size={17} style={{ position: 'absolute', left: 12, top: 13, color: 'var(--text-muted)' }} />
            <input className="input" style={{ paddingLeft: 36 }} placeholder="Search crop name..." value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <select className="select" style={{ width: 180 }} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="All">All Statuses</option>
            <option value="Planned">Planned</option>
            <option value="Growing">Growing</option>
            <option value="Harvested">Harvested</option>
            <option value="Failed">Failed</option>
          </select>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Crop</th>
                <th>Farmer</th>
                <th>Area (Acres)</th>
                <th>Sowing Date</th>
                <th>Expected Harvest</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {crops.length === 0 ? (
                <tr><td colSpan={7} style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No crop records yet.</td></tr>
              ) : (
                crops.map((c) => (
                  <tr key={c._id}>
                    <td><strong>{c.cropName}</strong></td>
                    <td>{c.farmerName || user.name}</td>
                    <td>{c.landAreaAcres}</td>
                    <td>{c.sowingDate?.split('T')[0]}</td>
                    <td>{c.expectedHarvestDate?.split('T')[0]}</td>
                    <td>
                      <span className={`badge ${c.status === 'Failed' ? 'badge-red' : c.status === 'Planned' ? 'badge-amber' : ''}`}>
                        {c.status}
                      </span>
                    </td>
                    <td style={{ display: 'flex', gap: 8 }}>
                      <button onClick={() => handleEdit(c)} className="btn btn-outline btn-sm"><Edit2 size={14} /></button>
                      <button onClick={() => handleDelete(c._id)} className="btn btn-danger btn-sm"><Trash2 size={14} /></button>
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

