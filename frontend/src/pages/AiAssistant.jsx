import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { Bot, Send, Trash2, Sparkles } from 'lucide-react';

const SAMPLE_QUESTIONS = [
  'How to take care of wheat crops?',
  'Why are crop leaves turning yellow?',
  'What is the best sowing season for rice?',
  'गेहूं की फसल में पहली सिंचाई कब करें?',
];

export default function AiAssistant() {
  const { user } = useAuth();
  const [history, setHistory] = useState([]);
  const [question, setQuestion] = useState('');
  const [language, setLanguage] = useState('en');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadHistory = async () => {
    try {
      const { data } = await api.get('/ai/history');
      setHistory(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (user) loadHistory();
  }, [user]);

  const askAi = async (qText) => {
    const q = (qText ?? question).trim();
    if (!q) return;
    setError('');
    setLoading(true);
    try {
      const { data } = await api.post('/ai/chat', { question: q, language });
      setHistory([data, ...history]);
      if (!qText) setQuestion('');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to get AI response right now.');
    } finally {
      setLoading(false);
    }
  };

  const handleClear = async () => {
    try {
      await api.delete('/ai/history');
      setHistory([]);
    } catch (err) {
      console.error(err);
    }
  };

  if (!user) {
    return (
      <section className="page-section">
        <div className="container" style={{ textAlign: 'center', padding: '60px 20px' }}>
          <h2>Please login to use the Krishi Mitra AI Assistant</h2>
          <Link to="/auth" className="btn btn-primary" style={{ marginTop: 14 }}>Login</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="page-section">
      <div className="container" style={{ maxWidth: 900 }}>
        <div className="page-header">
          <div>
            <h1>AI Farming Assistant (Hindi & English)</h1>
            <p>Ask agriculture questions powered by Google Gemini API with cautious advisory guidance</p>
          </div>
          {history.length > 0 && (
            <button onClick={handleClear} className="btn btn-danger btn-sm">
              <Trash2 size={15} /> Clear History
            </button>
          )}
        </div>

        <div className="card" style={{ marginBottom: 20 }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
            {SAMPLE_QUESTIONS.map((q) => (
              <button key={q} type="button" onClick={() => askAi(q)} className="btn btn-outline btn-sm">
                <Sparkles size={13} /> {q}
              </button>
            ))}
          </div>

          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={(e) => { e.preventDefault(); askAi(); }} style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <select className="select" style={{ width: 130 }} value={language} onChange={(e) => setLanguage(e.target.value)}>
              <option value="en">English</option>
              <option value="hi">Hindi (हिंदी)</option>
            </select>
            <input
              className="input"
              style={{ flex: 1, minWidth: 240 }}
              placeholder={language === 'hi' ? 'अपना कृषि प्रश्न पूछें...' : 'Ask your farming question...'}
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
            />
            <button className="btn btn-primary" disabled={loading}>
              <Send size={16} /> {loading ? 'Thinking...' : 'Ask AI'}
            </button>
          </form>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {history.map((item) => (
            <div key={item._id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span className="badge"><Bot size={14} /> {item.provider === 'gemini' ? 'Google Gemini AI' : 'Offline Fallback Guide'}</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{new Date(item.createdAt).toLocaleString()}</span>
              </div>
              <div style={{ fontWeight: 700, marginBottom: 8, color: 'var(--primary-dark)' }}>
                Q: {item.userQuestion}
              </div>
              <div style={{ whiteSpace: 'pre-line', fontSize: '0.94rem', background: 'var(--surface-alt)', padding: 14, borderRadius: 10 }}>
                {item.aiResponse}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

