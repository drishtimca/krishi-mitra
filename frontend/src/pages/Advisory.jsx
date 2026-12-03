import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { Search, Plus, Droplets, Sprout, Bug } from 'lucide-react';

export default function Advisory() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [advisories, setAdvisories] = useState([]);
  const [season, setSeason] = useState('All');
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    cropName: '',
    season: 'Kharif',
    soilType: '',
    irrigation: '',
    fertilizerSchedule: '',
    tips: '',
  });

  const loadAdvisories = async () => {
    try {
      const { data } = await api.get('/advisories', { params: { season, search } });
      setAdvisories(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadAdvisories();
  }, [season, search]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return navigate('/auth');
    try {
      await api.post('/advisories', form);
      setShowForm(false);
      setForm({ cropName: '', season: 'Kharif', soilType: '', irrigation: '', fertilizerSchedule: '', tips: '' });
      loadAdvisories();
    } catch (err) {
      alert(err.response?.data?.message || 'Error adding advisory');
    }
  };

  return (
    <section className="page-section">
      <div className="container">
        <div className="page-header">
          <div>
            <h1>Crop & Disease Advisory</h1>
            <p>Best practices for soil, irrigation, fertilizers & pest management</p>
          </div>
          <button onClick={() => (user ? setShowForm(!showForm) : navigate('/auth'))} className="btn btn-primary">
            <Plus size={18} /> {showForm ? 'Close' : 'Share Crop Tip'}
          </button>
        </div>

        {showForm && (
          <div className="card" style={{ marginBottom: 24 }}>
            <h3 style={{ marginBottom: 12 }}>Add Crop Advisory</h3>
            <form onSubmit={handleSubmit} className="grid-2" style={{ gap: 12 }}>
              <div className="form-group">
                <label>Crop Name</label>
                <input className="input" required value={form.cropName} onChange={(e) => setForm({ ...form, cropName: e.target.value })} placeholder="e.g. Mustard" />
              </div>
              <div className="form-group">
                <label>Season</label>
                <select className="select" value={form.season} onChange={(e) => setForm({ ...form, season: e.target.value })}>
                  <option value="Kharif">Kharif</option>
                  <option value="Rabi">Rabi</option>
                  <option value="Zaid">Zaid</option>
                  <option value="All Season">All Season</option>
                </select>
              </div>
              <div className="form-group">
                <label>Soil Type</label>
                <input className="input" required value={form.soilType} onChange={(e) => setForm({ ...form, soilType: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Irrigation Schedule</label>
                <input className="input" required value={form.irrigation} onChange={(e) => setForm({ ...form, irrigation: e.target.value })} />
              </div>
              <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                <label>Fertilizer Schedule</label>
                <input className="input" required value={form.fertilizerSchedule} onChange={(e) => setForm({ ...form, fertilizerSchedule: e.target.value })} />
              </div>
              <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                <label>Pro Tips</label>
                <textarea className="textarea" rows={2} value={form.tips} onChange={(e) => setForm({ ...form, tips: e.target.value })} />
              </div>
              <div>
                <button className="btn btn-primary">Publish Advisory</button>
              </div>
            </form>
          </div>
        )}

        <div className="filter-bar">
          <div style={{ position: 'relative', flex: 1, minWidth: 220 }}>
            <Search size={17} style={{ position: 'absolute', left: 12, top: 13, color: 'var(--text-muted)' }} />
            <input className="input" style={{ paddingLeft: 36 }} placeholder="Search crop (e.g. Wheat, Rice, Tomato)..." value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <select className="select" style={{ width: 180 }} value={season} onChange={(e) => setSeason(e.target.value)}>
            <option value="All">All Seasons</option>
            <option value="Kharif">Kharif</option>
            <option value="Rabi">Rabi</option>
            <option value="Zaid">Zaid</option>
            <option value="All Season">All Season</option>
          </select>
        </div>

        <div className="grid-2">
          {advisories.map((a) => (
            <div key={a._id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--primary-dark)' }}>{a.cropName}</h2>
                <span className="badge">{a.season}</span>
              </div>

              <div style={{ fontSize: '0.92rem' }}>
                <p><Sprout size={15} style={{ verticalAlign: 'middle', color: 'var(--primary)' }} /> <strong>Soil:</strong> {a.soilType}</p>
                <p style={{ marginTop: 6 }}><Droplets size={15} style={{ verticalAlign: 'middle', color: '#0284c7' }} /> <strong>Irrigation:</strong> {a.irrigation}</p>
                <p style={{ marginTop: 6 }}><strong>Fertilizer:</strong> {a.fertilizerSchedule}</p>
              </div>

              {a.commonDiseases?.length > 0 && (
                <div style={{ background: '#fff7ed', border: '1px solid #fed7aa', borderRadius: 10, padding: 12 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.88rem', color: '#9a3412', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Bug size={15} /> Common Diseases & Remedies
                  </div>
                  {a.commonDiseases.map((d, idx) => (
                    <div key={idx} style={{ fontSize: '0.86rem', marginBottom: 6 }}>
                      <strong>{d.name}:</strong> {d.symptoms} → <em>{d.remedy}</em>
                    </div>
                  ))}
                </div>
              )}

              {a.tips && (
                <div style={{ background: 'var(--surface-alt)', padding: 10, borderRadius: 10, fontSize: '0.88rem' }}>
                  <strong>Tip:</strong> {a.tips}
                </div>
              )}

              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>By {a.authorName}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

