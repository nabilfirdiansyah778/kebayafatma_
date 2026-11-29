import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, CalendarCheck, Heart, ShieldCheck, MessageCircle, MapPin } from 'lucide-react';
import { kebayaData, heelsData, BUSINESS_INFO } from '../data/products';

export default function Home() {
  const featuredKebaya = [
    { code: "PS01", ...kebayaData["PS01"] },
    { code: "M07", ...kebayaData["M07"] },
    { code: "D01", ...kebayaData["D01"] },
    { code: "W02", ...kebayaData["W02"] },
  ];

  const featuredHeels = Object.entries(heelsData).slice(0, 4);

  return (
    <div className="w-full overflow-hidden bg-[#FAF7F2]">
      {/* 1. NEW EDITORIAL ARCH HERO SECTION */}
      <section className="relative pt-10 pb-20 lg:pt-16 lg:pb-28 px-4 overflow-hidden bg-gradient-to-b from-[#F5ECE0] via-[#FAF7F2] to-[#FAF7F2]">
        {/* Soft Champagne Glows */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#E6C99C]/35 rounded-full blur-[110px] pointer-events-none" />
        <div className="absolute bottom-0 -left-24 w-96 h-96 bg-[#EED6D3]/40 rounded-full blur-[110px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Kiri: Editorial Copy */}
            <div className="lg:col-span-6 text-center lg:text-left space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur border border-[#E2D0B6] text-[#8A6B3F] text-xs font-bold tracking-widest uppercase shadow-sm">
                <Sparkles size={14} className="text-[#C8A46B]" /> Start from Rp 100k • Fitting by Appointment
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-[#2C221E] leading-[1.15]">
                Tampil Menawan di{' '}
                <span className="italic font-light text-[#9A7B4F] block sm:inline">
                  Momen Spesial
                </span>{' '}
                Tanpa Bikin Kantong Bolong.
              </h1>

              <p className="text-[#6B5B50] text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Koleksi kebaya kekinian, bersih, dan wangi siap pakai dari <strong className="text-[#2C221E]">@kebayafatma_</strong>. Tersedia juga koleksi heels elegan untuk melengkapi tampilanmu! 🌸
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
                <Link
                  to="/koleksi"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#2C221E] hover:bg-[#9A7B4F] text-[#FAF7F2] font-semibold px-8 py-4 rounded-full shadow-lg shadow-[#2C221E]/15 transition-all hover:-translate-y-0.5"
                >
                  Lihat Katalog Kebaya <ArrowRight size={18} />
                </Link>
                <a
                  href={`https://wa.me/${BUSINESS_INFO.waNumber}?text=Halo%20Admin%20Kebaya%20Fatma,%20saya%20ingin%20tanya%20jadwal%20fitting`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-[#F5ECE0] text-[#2C221E] border border-[#DCC7A6] font-semibold px-7 py-4 rounded-full transition"
                >
                  <MessageCircle size={18} className="text-[#9A7B4F]" /> Booking Fitting
                </a>
              </div>

              {/* Mini Trust Bar */}
              <div className="grid grid-cols-3 gap-3 pt-4 max-w-md mx-auto lg:mx-0">
                <div className="bg-white/75 border border-[#EFE4D3] rounded-2xl p-3 text-center">
                  <p className="font-serif font-bold text-lg text-[#2C221E]">30+</p>
                  <p className="text-[11px] text-[#7D6C60]">Koleksi Kebaya</p>
                </div>
                <div className="bg-white/75 border border-[#EFE4D3] rounded-2xl p-3 text-center">
                  <p className="font-serif font-bold text-lg text-[#2C221E]">Free</p>
                  <p className="text-[11px] text-[#7D6C60]">Resize Pas Badan</p>
                </div>
                <div className="bg-white/75 border border-[#EFE4D3] rounded-2xl p-3 text-center">
                  <p className="font-serif font-bold text-lg text-[#2C221E]">50k</p>
                  <p className="text-[11px] text-[#7D6C60]">Add-On Heels</p>
                </div>
              </div>
            </div>

            {/* Kanan: Editorial Arch Frame + Accent Cards */}
            <div className="lg:col-span-6 relative flex justify-center items-center pt-4 lg:pt-0">
              <div className="relative w-full max-w-md">
                {/* Main Arch Image */}
                <div className="w-[82%] mx-auto aspect-[3/4] rounded-t-[180px] rounded-b-[28px] overflow-hidden border-[6px] border-white shadow-2xl shadow-[#9A7B4F]/20 bg-[#EFE6D5]">
                  <img
                    src="/kebaya/M11 hijab.webp"
                    alt="Kebaya Fatma Signature"
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                {/* Floating Thumbnail Kiri Bawah (Heels Add-On) */}
                <div className="absolute -bottom-5 left-0 sm:-left-4 bg-white/95 backdrop-blur-md p-2.5 pr-4 rounded-2xl shadow-xl border border-[#EADBC5] flex items-center gap-3 max-w-[220px]">
                  <img
                    src="/heels/Stc gold.webp"
                    alt="Add-On Heels"
                    className="w-14 h-14 rounded-xl object-cover border border-[#EFE4D3]"
                  />
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#9A7B4F]">Add-On Heels</span>
                    <p className="text-xs font-serif font-bold text-[#2C221E]">Tersedia 8 Model</p>
                    <p className="text-[11px] text-[#7D6C60]">Mulai Rp 50.000</p>
                  </div>
                </div>

                {/* Floating Badge Kanan Atas */}
                <div className="absolute top-10 -right-1 sm:-right-4 bg-[#2C221E] text-[#FAF7F2] px-4 py-3 rounded-2xl shadow-xl border border-[#C8A46B]/50 text-center">
                  <p className="text-[10px] uppercase tracking-widest text-[#D6B88A] font-bold">Durasi Sewa</p>
                  <p className="font-serif text-lg font-bold leading-tight">3 Hari</p>
                  <p className="text-[10px] text-[#D6C7B6]">Bersih & Wangi</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. KEUNGGULAN */}
      <section className="py-12 px-4 bg-white border-y border-[#EFE4D3]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Sparkles, title: "Bersih, Wangi & Siap Pakai", desc: "Setiap kebaya & heels dirawat secara higienis dan wangi sebelum diserahkan ke tanganmu." },
            { icon: CalendarCheck, title: "Cek Jadwal Real-Time", desc: "Pilih tanggal acaramu dan langsung lihat kebaya serta ukuran heels yang ready di tanggal tersebut." },
            { icon: ShieldCheck, title: "Free Resize & Harga Ramah", desc: "Tersedia layanan free resize agar pas di badan, dengan harga sewa mulai Rp 75k - 100k saja." },
          ].map((item, idx) => (
            <div key={idx} className="flex items-start gap-4 p-5 rounded-2xl bg-[#FAF7F2] border border-[#EFE4D3]">
              <div className="p-3 rounded-xl bg-[#EFE6D5] text-[#9A7B4F] shrink-0">
                <item.icon size={22} />
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg text-[#2C221E] mb-1">{item.title}</h3>
                <p className="text-sm text-[#6B5B50] leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. KOLEKSI KEBAYA TERFAVORIT */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-12 gap-4 text-center md:text-left">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9A7B4F] mb-2">Pilihan Favorit</p>
            <h2 className="text-3xl sm:text-4xl font-serif text-[#2C221E]">Koleksi Kebaya Terpopuler</h2>
          </div>
          <Link to="/koleksi" className="inline-flex items-center gap-2 text-sm font-bold text-[#9A7B4F] hover:text-[#2C221E] border-b border-[#C8A46B] pb-1 transition">
            Lihat Semua Kebaya <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-7">
          {featuredKebaya.map((prod) => (
            <Link
              key={prod.code}
              to={`/produk/${prod.code}`}
              className="group bg-white rounded-3xl p-3 border border-[#EFE4D3] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col"
            >
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#F5ECE0] mb-3.5">
                <img
                  src={prod.images[0]}
                  alt={prod.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-2.5 left-2.5 bg-white/90 backdrop-blur px-2.5 py-1 rounded-full text-[10px] font-bold text-[#2C221E] tracking-wider">
                  {prod.code}
                </span>
              </div>
              <div className="px-1.5 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="font-serif font-bold text-[#2C221E] text-sm sm:text-lg leading-snug mb-1">
                    {prod.name}
                  </h3>
                  <p className="text-xs font-bold text-[#9A7B4F]">Mulai {prod.priceStart}</p>
                </div>
                <span className="mt-3 block text-center text-xs font-bold py-2.5 rounded-xl bg-[#FAF7F2] text-[#2C221E] group-hover:bg-[#2C221E] group-hover:text-white transition">
                  Cek Tanggal & Order
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. PREVIEW ADD-ON HEELS */}
      <section className="py-16 px-4 bg-[#F5ECE0]/70 border-y border-[#E8DCC8]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#9A7B4F] mb-2">
              <Heart size={14} /> Lengkapi Look Kamu
            </span>
            <h2 className="text-3xl font-serif text-[#2C221E] mb-2">Koleksi Add-On Heels</h2>
            <p className="text-sm text-[#6B5B50]">
              Cukup Rp 50.000 / 3 hari (tinggi 7cm). Pilih kebaya dan tanggal acaramu dulu, lalu tambahkan heels yang ready di tanggal tersebut!
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {featuredHeels.map(([code, item]) => (
              <div key={code} className="bg-white rounded-2xl p-3 border border-[#E8DCC8] text-center shadow-sm">
                <div className="aspect-square rounded-xl overflow-hidden bg-[#FAF7F2] mb-3">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <p className="text-[10px] font-bold text-[#9A7B4F] uppercase tracking-wider">{code}</p>
                <h4 className="font-serif font-bold text-[#2C221E] text-sm sm:text-base">{item.name}</h4>
                <p className="text-xs text-[#7D6C60] mt-0.5">Size {item.sizes.join(", ")} • {item.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. INFO FITTING & LOKASI */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto bg-[#2C221E] text-[#FAF7F2] rounded-[2rem] p-8 sm:p-12 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#C8A46B]/15 rounded-full blur-3xl pointer-events-none" />
          <MapPin size={32} className="text-[#D6B88A] mx-auto mb-4" />
          <h2 className="text-3xl sm:text-4xl font-serif mb-3">Fitting by Appointment</h2>
          <p className="text-[#D6C7B6] text-sm sm:text-base max-w-xl mx-auto leading-relaxed mb-8">
            {BUSINESS_INFO.addressNote}
          </p>
          <a
            href={`https://wa.me/${BUSINESS_INFO.waNumber}?text=Halo%20Admin%20Kebaya%20Fatma,%20saya%20mau%20buat%20janji%20fitting`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-[#C8A46B] hover:bg-[#D6B88A] text-[#2C221E] font-bold px-8 py-4 rounded-full transition shadow-lg"
          >
            <MessageCircle size={18} /> Buat Janji Fitting via WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}