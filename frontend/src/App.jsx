import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import Farmers from './pages/Farmers';
import Crops from './pages/Crops';
import AiAssistant from './pages/AiAssistant';
import CropCalendar from './pages/CropCalendar';
import Marketplace from './pages/Marketplace';
import Advisory from './pages/Advisory';
import MandiWeather from './pages/MandiWeather';
import Equipment from './pages/Equipment';
import SchemesForum from './pages/SchemesForum';

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <BrowserRouter>
          <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Navbar />
            <main style={{ flex: 1 }}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/auth" element={<Auth />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/farmers" element={<Farmers />} />
                <Route path="/crops" element={<Crops />} />
                <Route path="/assistant" element={<AiAssistant />} />
                <Route path="/calendar" element={<CropCalendar />} />
                <Route path="/marketplace" element={<Marketplace />} />
                <Route path="/advisory" element={<Advisory />} />
                <Route path="/mandi" element={<MandiWeather />} />
                <Route path="/equipment" element={<Equipment />} />
                <Route path="/community" element={<SchemesForum />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </AuthProvider>
    </LanguageProvider>
  );
}
