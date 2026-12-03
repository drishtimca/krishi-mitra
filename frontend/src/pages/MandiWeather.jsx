import { useEffect, useState } from 'react';
import api from '../api/axios';
import { CloudSun, TrendingUp, TrendingDown, Minus, Search, Droplets, Wind } from 'lucide-react';

export default function MandiWeather() {
  const [prices, setPrices] = useState([]);
  const [stateFilter, setStateFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [city, setCity] = useState('Indore');
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    const loadWeather = async () => {
      try {
        const { data } = await api.get('/weather', { params: { city } });
        setWeather(data);
      } catch (err) {
        console.error(err);
      }
    };
    loadWeather();
  }, [city]);

  useEffect(() => {
    const loadPrices = async () => {
      try {
        const { data } = await api.get('/mandi', { params: { state: stateFilter, search } });
        setPrices(data);
      } catch (err) {
        console.error(err);
      }
    };
    loadPrices();
  }, [stateFilter, search]);

  return (
    <section className="page-section">
      <div className="container">
        <div className="page-header">
          <div>
            <h1>Weather Dashboard & Mandi Prices</h1>
            <p>Live OpenWeather forecast & daily modal crop rates across Indian mandis</p>
          </div>
        </div>

        {weather && (
          <div className="card" style={{ marginBottom: 28, background: 'linear-gradient(135deg, #0f4c81 0%, #1d6fa5 100%)', color: '#fff' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <CloudSun size={46} />
                <div>
                  <div style={{ fontSize: '0.84rem', opacity: 0.85 }}>
                    {weather.source === 'openweather' ? 'Live OpenWeather API' : 'Weather Advisory (Fallback Mode)'}
                  </div>
                  <h2 style={{ fontSize: '1.8rem', fontWeight: 800 }}>
                    {weather.city} — {weather.temp}°C ({weather.condition})
                  </h2>
                  <div style={{ display: 'flex', gap: 16, fontSize: '0.9rem', marginTop: 6, opacity: 0.92 }}>
                    <span><Droplets size={14} style={{ verticalAlign: 'middle' }} /> Humidity: {weather.humidity}%</span>
                    <span><Wind size={14} style={{ verticalAlign: 'middle' }} /> Wind: {weather.windSpeed} km/h</span>
                    <span>Rainfall: {weather.rainfall}</span>
                  </div>
                </div>
              </div>
              <div>
                <select className="select" value={city} onChange={(e) => setCity(e.target.value)} style={{ minWidth: 170 }}>
                  <option value="Indore">Indore, MP</option>
                  <option value="Bhopal">Bhopal, MP</option>
                  <option value="Karnal">Karnal, HR</option>
                  <option value="Nashik">Nashik, MH</option>
                  <option value="Jaipur">Jaipur, RJ</option>
                </select>
              </div>
            </div>

            {weather.forecast?.length > 0 && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 10, marginTop: 18 }}>
                {weather.forecast.map((f) => (
                  <div key={f.date} style={{ background: 'rgba(255,255,255,0.14)', borderRadius: 10, padding: 10, textAlign: 'center' }}>
                    <div style={{ fontSize: '0.8rem', opacity: 0.88 }}>{f.date}</div>
                    <div style={{ fontSize: '1.2rem', fontWeight: 800, margin: '4px 0' }}>{f.temp}°C</div>
                    <div style={{ fontSize: '0.78rem', textTransform: 'capitalize' }}>{f.condition}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="filter-bar">
          <div style={{ position: 'relative', flex: 1, minWidth: 220 }}>
            <Search size={17} style={{ position: 'absolute', left: 12, top: 13, color: 'var(--text-muted)' }} />
            <input className="input" style={{ paddingLeft: 36 }} placeholder="Search crop name..." value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <select className="select" style={{ width: 200 }} value={stateFilter} onChange={(e) => setStateFilter(e.target.value)}>
            <option value="All">All States</option>
            <option value="Madhya Pradesh">Madhya Pradesh</option>
            <option value="Maharashtra">Maharashtra</option>
            <option value="Haryana">Haryana</option>
            <option value="Rajasthan">Rajasthan</option>
            <option value="Karnataka">Karnataka</option>
          </select>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Crop</th>
                <th>Mandi</th>
                <th>State</th>
                <th>Min Price (₹/Q)</th>
                <th>Max Price (₹/Q)</th>
                <th>Modal Price (₹/Q)</th>
                <th>Trend</th>
              </tr>
            </thead>
            <tbody>
              {prices.map((p) => (
                <tr key={p._id}>
                  <td><strong>{p.cropName}</strong></td>
                  <td>{p.mandiName}</td>
                  <td>{p.state}</td>
                  <td>₹{p.minPrice}</td>
                  <td>₹{p.maxPrice}</td>
                  <td><strong style={{ color: 'var(--primary)' }}>₹{p.modalPrice}</strong></td>
                  <td>
                    {p.trend === 'up' && <span className="badge"><TrendingUp size={14} /> Rising</span>}
                    {p.trend === 'down' && <span className="badge badge-red"><TrendingDown size={14} /> Falling</span>}
                    {p.trend === 'stable' && <span className="badge badge-amber"><Minus size={14} /> Stable</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
