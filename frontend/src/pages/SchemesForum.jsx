import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { Landmark, MessageSquare, Send } from 'lucide-react';

const GOVT_SCHEMES = [
  {
    title: 'PM-KISAN Samman Nidhi',
    benefit: '₹6,000 per year in 3 equal installments',
    eligibility: 'All landholding farmer families across India.',
    howToApply: 'Apply via pmkisan.gov.in or nearest CSC center with Aadhaar & land records.',
    source: 'Ministry of Agriculture & Farmers Welfare (pmkisan.gov.in)',
    lastUpdated: 'Nov 2026',
  },
  {
    title: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
    benefit: 'Crop insurance against natural calamities, pests & diseases',
    eligibility: 'Farmers growing notified crops in notified areas (2% Kharif, 1.5% Rabi premium).',
    howToApply: 'Register at pmfby.gov.in or through your bank / KCC.',
    source: 'PMFBY Portal (pmfby.gov.in)',
    lastUpdated: 'Nov 2026',
  },
  {
    title: 'Kisan Credit Card (KCC)',
    benefit: 'Short-term crop loans up to ₹3 Lakh at 4% effective interest',
    eligibility: 'Farmers, tenant farmers, oral lessees & sharecroppers.',
    howToApply: 'Visit any nationalized or cooperative bank with land & ID documents.',
    source: 'NABARD / RBI Guidelines',
    lastUpdated: 'Nov 2026',
  },
  {
    title: 'Soil Health Card Scheme',
    benefit: 'Free soil nutrient testing & crop-wise fertilizer recommendation',
    eligibility: 'All farmers across India.',
    howToApply: 'Contact nearest Krishi Vigyan Kendra (KVK) or Agriculture Department.',
    source: 'Soil Health Portal (soilhealth.dac.gov.in)',
    lastUpdated: 'Nov 2026',
  },
];

export default function SchemesForum() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Crop Help');
  const [content, setContent] = useState('');
  const [replyText, setReplyText] = useState({});

  const loadPosts = async () => {
    try {
      const { data } = await api.get('/forum');
      setPosts(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  const handleCreatePost = async (e) => {
    e.preventDefault();
    if (!user) return navigate('/auth');
    try {
      await api.post('/forum', { title, category, content });
      setTitle('');
      setContent('');
      loadPosts();
    } catch (err) {
      alert(err.response?.data?.message || 'Could not post question');
    }
  };

  const handleReply = async (postId) => {
    if (!user) return navigate('/auth');
    const text = replyText[postId];
    if (!text?.trim()) return;
    try {
      await api.post(`/forum/${postId}/reply`, { text });
      setReplyText({ ...replyText, [postId]: '' });
      loadPosts();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to reply');
    }
  };

  return (
    <section className="page-section">
      <div className="container">
        <div className="page-header">
          <div>
            <h1>Government Schemes & Farmer Forum</h1>
            <p>Key welfare schemes for Indian farmers and community Q&A support</p>
          </div>
        </div>

        <h2 style={{ fontSize: '1.3rem', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
          <Landmark size={20} color="var(--primary)" /> Key Government Schemes
        </h2>
        <div className="grid-2" style={{ marginBottom: 38 }}>
          {GOVT_SCHEMES.map((s) => (
            <div key={s.title} className="card">
              <span className="badge badge-amber" style={{ marginBottom: 8 }}>Govt Scheme</span>
              <h3 style={{ fontSize: '1.12rem', fontWeight: 700, marginBottom: 6 }}>{s.title}</h3>
              <p style={{ fontSize: '0.9rem', marginBottom: 4 }}><strong>Benefit:</strong> {s.benefit}</p>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: 4 }}><strong>Eligibility:</strong> {s.eligibility}</p>
              <p style={{ fontSize: '0.88rem', color: 'var(--primary-dark)' }}><strong>Apply:</strong> {s.howToApply}</p>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 8 }}>Source: {s.source} • Last Updated: {s.lastUpdated}</p>
            </div>
          ))}
        </div>

        <h2 style={{ fontSize: '1.3rem', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
          <MessageSquare size={20} color="var(--primary)" /> Community Q&A Forum
        </h2>

        <div className="card" style={{ marginBottom: 24 }}>
          <h3 style={{ marginBottom: 12, fontSize: '1.05rem' }}>Ask a Question to Farmers & Experts</h3>
          <form onSubmit={handleCreatePost}>
            <div className="grid-2" style={{ gap: 12 }}>
              <div className="form-group">
                <label>Question Title</label>
                <input className="input" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Best fertilizer for soybean?" />
              </div>
              <div className="form-group">
                <label>Category</label>
                <select className="select" value={category} onChange={(e) => setCategory(e.target.value)}>
                  <option value="Crop Help">Crop Help</option>
                  <option value="Pest Control">Pest Control</option>
                  <option value="Market">Market</option>
                  <option value="Govt Schemes">Govt Schemes</option>
                  <option value="General">General</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label>Details</label>
              <textarea className="textarea" rows={2} required value={content} onChange={(e) => setContent(e.target.value)} placeholder="Describe your crop, soil, or issue..." />
            </div>
            <button className="btn btn-primary btn-sm">Post Question</button>
          </form>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {posts.map((p) => (
            <div key={p._id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <span className="badge">{p.category}</span>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  Asked by <strong>{p.authorName}</strong>
                </span>
              </div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: 6 }}>{p.title}</h3>
              <p style={{ fontSize: '0.93rem', color: 'var(--text-muted)', marginBottom: 14 }}>{p.content}</p>

              {p.replies?.length > 0 && (
                <div style={{ background: 'var(--surface-alt)', borderRadius: 10, padding: 12, marginBottom: 12 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.85rem', marginBottom: 6 }}>Replies ({p.replies.length})</div>
                  {p.replies.map((r, i) => (
                    <div key={i} style={{ fontSize: '0.88rem', padding: '6px 0', borderBottom: i < p.replies.length - 1 ? '1px solid var(--border)' : 'none' }}>
                      <strong>{r.userName}:</strong> {r.text}
                    </div>
                  ))}
                </div>
              )}

              <div style={{ display: 'flex', gap: 8 }}>
                <input
                  className="input"
                  placeholder="Write a helpful reply..."
                  value={replyText[p._id] || ''}
                  onChange={(e) => setReplyText({ ...replyText, [p._id]: e.target.value })}
                />
                <button onClick={() => handleReply(p._id)} className="btn btn-outline btn-sm">
                  <Send size={15} /> Reply
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

