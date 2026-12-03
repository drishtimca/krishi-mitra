export default function CropCalendar() {
  const calendar = [
    { season: 'Kharif (June – Oct)', crops: 'Rice (Paddy), Soybean, Maize, Cotton, Bajra', sowing: 'June – July (Monsoon onset)', harvest: 'Sept – Oct', fertilizer: 'NPK 100:50:50 kg/ha + Zinc Sulphate 25 kg/ha' },
    { season: 'Rabi (Oct – March)', crops: 'Wheat, Mustard, Gram (Chana), Barley, Pea', sowing: 'Oct – Nov', harvest: 'March – April', fertilizer: 'NPK 120:60:40 kg/ha (split Nitrogen doses)' },
    { season: 'Zaid (March – June)', crops: 'Watermelon, Cucumber, Moong, Sunflower', sowing: 'March – April', harvest: 'May – June', fertilizer: 'Organic FYM + NPK 60:40:40 kg/ha' },
  ];

  const fertilizers = [
    { name: 'Urea (46% N)', role: 'Vegetative leaf & stem growth', usage: 'Apply in 2-3 split doses; avoid applying on dry soil.' },
    { name: 'DAP (18% N, 46% P)', role: 'Strong root development & early establishment', usage: 'Apply as basal dose at sowing time.' },
    { name: 'MOP (60% K)', role: 'Disease resistance, grain weight & drought tolerance', usage: 'Apply at sowing or before flowering.' },
    { name: 'Vermicompost / FYM', role: 'Improves soil microbes, moisture & organic carbon', usage: 'Mix 5-10 tonnes/ha during land preparation.' },
  ];

  return (
    <section className="page-section">
      <div className="container">
        <div className="page-header">
          <div>
            <h1>Indian Crop Calendar & Fertilizer Guide</h1>
            <p>Season-wise sowing & harvesting windows along with general fertilizer practices</p>
          </div>
        </div>

        <div className="table-wrap" style={{ marginBottom: 32 }}>
          <table>
            <thead>
              <tr>
                <th>Season</th>
                <th>Major Crops</th>
                <th>Sowing Window</th>
                <th>Harvest Window</th>
                <th>General NPK Guide</th>
              </tr>
            </thead>
            <tbody>
              {calendar.map((row) => (
                <tr key={row.season}>
                  <td><strong>{row.season}</strong></td>
                  <td>{row.crops}</td>
                  <td>{row.sowing}</td>
                  <td>{row.harvest}</td>
                  <td>{row.fertilizer}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 style={{ fontSize: '1.35rem', marginBottom: 14 }}>General Fertilizer Information</h2>
        <div className="grid-2">
          {fertilizers.map((f) => (
            <div key={f.name} className="card">
              <span className="badge" style={{ marginBottom: 8 }}>Nutrient Guide</span>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 6 }}>{f.name}</h3>
              <p style={{ fontSize: '0.9rem', marginBottom: 4 }}><strong>Role:</strong> {f.role}</p>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}><strong>Usage:</strong> {f.usage}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

