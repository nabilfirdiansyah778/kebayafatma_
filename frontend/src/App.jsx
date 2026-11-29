import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Koleksi from './pages/Koleksi';
import DetailProduk from './pages/DetailProduk';
import SyaratKetentuan from './pages/SyaratKetentuan';
import Testimoni from './pages/Testimoni';
import Dashboard from './pages/Dashboard';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2C221E] font-sans flex flex-col selection:bg-[#E8D5B7] selection:text-[#2C221E]">
      <Router>
        <ScrollToTop />
        <Navbar />
        <main className="flex-grow pt-20">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/koleksi" element={<Koleksi />} />
            <Route path="/produk/:code" element={<DetailProduk />} />
            <Route path="/snk" element={<SyaratKetentuan />} />
            <Route path="/testimoni" element={<Testimoni />} />
            <Route path="/dashboard-admin" element={<Dashboard />} />
          </Routes>
        </main>
        <Footer />
      </Router>
    </div>
  );
}