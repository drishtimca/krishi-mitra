import { Link } from 'react-router-dom';
import { ShoppingBag, BookOpen, Tractor, TrendingUp, Users, ArrowRight } from 'lucide-react';

export default function Home() {
  const features = [
    {
      icon: <ShoppingBag size={26} color="#1b6b3a" />,
      title: 'Direct Farmer Marketplace',
      desc: 'Buy & sell crops, seeds, organic fertilizers, and pesticides directly without middlemen.',
      link: '/marketplace',
    },
    {
      icon: <BookOpen size={26} color="#1b6b3a" />,
      title: 'Crop & Disease Advisory',
      desc: 'Season-wise soil, irrigation, fertilizer schedules, and pest/disease remedies.',
      link: '/advisory',
    },
    {
      icon: <TrendingUp size={26} color="#1b6b3a" />,
      title: 'Mandi Prices & Weather',
      desc: 'Check daily modal mandi rates across states along with local weather advisories.',
      link: '/mandi',
    },
    {
      icon: <Tractor size={26} color="#1b6b3a" />,
      title: 'Equipment Rental',
      desc: 'Rent tractors, rotavators, harvesters, and sprayers from nearby farmers.',
      link: '/equipment',
    },
    {
      icon: <Users size={26} color="#1b6b3a" />,
      title: 'Govt Schemes & Forum',
      desc: 'Explore PM-KISAN, PMFBY, KCC details and ask farming questions to the community.',
      link: '/community',
    },
  ];

  return (
    <div>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="badge" style={{ background: 'rgba(255,255,255,0.2)', color: '#fff', marginBottom: 16 }}>
              Digital Krishi Companion
            </span>
            <h1>Smart Farming, Better Harvests & Fair Prices</h1>
            <p>
              Farmer Friend connects Indian farmers and buyers on one platform — with crop advisory,
              live mandi rates, equipment rentals, and direct farm-to-market trading.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link to="/marketplace" className="btn btn-accent">
                Explore Marketplace <ArrowRight size={18} />
              </Link>
              <Link to="/auth" className="btn" style={{ background: '#fff', color: '#134e2a' }}>
                Join as Farmer / Buyer
              </Link>
            </div>
          </div>

          <div className="hero-stats">
            <div className="stat-box">
              <h3>100% Direct</h3>
              <span>Zero middleman marketplace</span>
            </div>
            <div className="stat-box">
              <h3>Rabi & Kharif</h3>
              <span>Expert crop & pest guides</span>
            </div>
            <div className="stat-box">
              <h3>Live Mandi</h3>
              <span>State-wise modal prices</span>
            </div>
            <div className="stat-box">
              <h3>24/7 Forum</h3>
              <span>Farmer & expert Q&A</span>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="page-header">
            <div>
              <h1>Everything a Farmer Needs</h1>
              <p>Choose a module to get started right away</p>
            </div>
          </div>

          <div className="grid-3">
            {features.map((f) => (
              <Link to={f.link} key={f.title} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: '#e3f2e8', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {f.icon}
                </div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>{f.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.94rem', flex: 1 }}>{f.desc}</p>
                <span style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  Open Module <ArrowRight size={15} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

