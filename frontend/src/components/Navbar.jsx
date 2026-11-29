import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/products';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  const navLinks = [
    { name: 'Beranda', path: '/' },
    { name: 'Katalog', path: '/koleksi' },
    { name: 'Syarat & Ketentuan', path: '/snk' },
    { name: 'Testimoni', path: '/testimoni' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#FAF7F2]/90 backdrop-blur-md border-b border-[#E8DCC8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <img
            src="/logo.webp"
            alt="Kebaya Fatma Logo"
            className="w-11 h-11 rounded-full object-cover border-2 border-[#C8A46B] shadow-sm group-hover:scale-105 transition"
          />
          <div>
            <span className="block font-serif text-xl font-bold text-[#2C221E] leading-none">
              Kebaya Fatma
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#9A7B4F] font-semibold">
              {BUSINESS_INFO.igHandle}
            </span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-semibold tracking-wide transition ${
                pathname === link.path
                  ? 'text-[#9A7B4F] border-b-2 border-[#C8A46B] pb-1'
                  : 'text-[#5A4B42] hover:text-[#9A7B4F]'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <a
            href={`https://wa.me/${BUSINESS_INFO.waNumber}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-[#2C221E] hover:bg-[#9A7B4F] text-[#FAF7F2] text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-full transition shadow-md"
          >
            <MessageCircle size={15} /> Hubungi Admin
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 rounded-xl bg-white border border-[#E8DCC8] text-[#2C221E]"
          aria-label="Toggle Menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="md:hidden bg-[#FAF7F2] border-b border-[#E8DCC8] px-4 py-5 space-y-3 shadow-xl">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setOpen(false)}
              className={`block py-2.5 px-4 rounded-xl text-sm font-bold ${
                pathname === link.path
                  ? 'bg-[#EFE6D5] text-[#2C221E]'
                  : 'text-[#5A4B42] hover:bg-white'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <a
            href={`https://wa.me/${BUSINESS_INFO.waNumber}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 w-full bg-[#2C221E] text-white py-3 rounded-xl text-sm font-bold"
          >
            <MessageCircle size={16} /> Chat WhatsApp Admin
          </a>
        </div>
      )}
    </nav>
  );
}