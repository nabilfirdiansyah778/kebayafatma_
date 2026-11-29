import { Link } from 'react-router-dom';
import { Instagram, Phone, MapPin, CreditCard } from 'lucide-react';
import { BUSINESS_INFO } from '../data/products';

export default function Footer() {
  return (
    <footer className="bg-[#2C221E] text-[#EFE6D5] pt-16 pb-8 px-4 border-t border-[#C8A46B]/30">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-white/10">
        {/* Brand */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <img
              src="/logo.webp"
              alt="Kebaya Fatma"
              className="w-12 h-12 rounded-full object-cover border-2 border-[#C8A46B]"
            />
            <div>
              <h3 className="font-serif text-2xl font-bold text-white">Kebaya Fatma</h3>
              <p className="text-xs text-[#D6B88A] tracking-widest uppercase">Sewa Kebaya & Heels</p>
            </div>
          </div>
          <p className="text-sm text-[#D6C7B6] leading-relaxed">
            Solusi tampil menawan di momen spesial tanpa bikin kantong bolong! Koleksi kebaya kekinian, bersih, dan wangi siap pakai.
          </p>
        </div>

        {/* Kontak & Lokasi */}
        <div className="space-y-3 text-sm">
          <h4 className="font-serif text-lg font-bold text-[#E8D5B7] mb-3">Kontak & Fitting</h4>
          <a href={`https://wa.me/${BUSINESS_INFO.waNumber}`} target="_blank" rel="noreferrer" className="flex items-center gap-2.5 text-[#EFE6D5] hover:text-[#D6B88A] transition">
            <Phone size={16} className="text-[#C8A46B]" /> {BUSINESS_INFO.waDisplay}
          </a>
          <a href={BUSINESS_INFO.igUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2.5 text-[#EFE6D5] hover:text-[#D6B88A] transition">
            <Instagram size={16} className="text-[#C8A46B]" /> Instagram & TikTok: {BUSINESS_INFO.igHandle}
          </a>
          <p className="flex items-start gap-2.5 text-[#D6C7B6] pt-1">
            <MapPin size={16} className="text-[#C8A46B] shrink-0 mt-0.5" />
            <span>{BUSINESS_INFO.addressNote}</span>
          </p>
        </div>

        {/* Pembayaran & Menu */}
        <div className="space-y-4 text-sm">
          <h4 className="font-serif text-lg font-bold text-[#E8D5B7]">Rekening Resmi</h4>
          <div className="bg-white/5 border border-[#C8A46B]/30 rounded-2xl p-4">
            <p className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#D6B88A] font-bold mb-1">
              <CreditCard size={14} /> Bank {BUSINESS_INFO.bank.name}
            </p>
            <p className="text-lg font-mono font-bold text-white tracking-wider">{BUSINESS_INFO.bank.number}</p>
            <p className="text-xs text-[#D6C7B6] mt-0.5">a.n. {BUSINESS_INFO.bank.holder}</p>
          </div>
          <div className="flex gap-4 text-xs text-[#D6C7B6] pt-1">
            <Link to="/koleksi" className="hover:text-white">Katalog</Link>
            <Link to="/snk" className="hover:text-white">Syarat & Ketentuan</Link>
            <Link to="/dashboard-admin" className="hover:text-white">Admin</Link>
          </div>
        </div>
      </div>

      <p className="text-center text-xs text-[#A39382] mt-8">
        © {new Date().getFullYear()} Kebaya Fatma ({BUSINESS_INFO.igHandle}). All rights reserved.
      </p>
    </footer>
  );
}