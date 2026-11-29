import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { format, addDays } from "date-fns";
import { Sparkles, Search, Filter, Calendar as CalIcon, X, ArrowRight, ChevronLeft, ChevronRight, Info } from 'lucide-react';
import { kebayaData, heelsData, kebayaCategories, WEB_APP_URL } from '../data/products';

export default function Koleksi() {
  const [activeCatalog, setActiveCatalog] = useState('kebaya'); // 'kebaya' | 'heels'
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [selectedDate, setSelectedDate] = useState(null);

  const [bookedData, setBookedData] = useState({ kebaya: {}, heels: {} });
  const [isLoadingDB, setIsLoadingDB] = useState(true);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  useEffect(() => {
    fetch(WEB_APP_URL)
      .then((res) => res.json())
      .then((data) => {
        setBookedData(data || { kebaya: {}, heels: {} });
        setIsLoadingDB(false);
      })
      .catch(() => setIsLoadingDB(false));
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedCategory, selectedDate, activeCatalog]);

  const allKebaya = Object.entries(kebayaData).map(([code, data]) => ({ code, ...data }));
  const allHeels = Object.entries(heelsData).map(([code, data]) => ({ code, ...data }));

  const filteredKebaya = allKebaya.filter((prod) => {
    if (selectedCategory !== 'Semua' && prod.category !== selectedCategory) return false;
    if (searchTerm) {
      const q = searchTerm.toLowerCase();
      if (!prod.name.toLowerCase().includes(q) && !prod.code.toLowerCase().includes(q)) return false;
    }
    if (selectedDate) {
      const days = [0, 1, 2].map((i) => format(addDays(selectedDate, i), 'yyyy-MM-dd'));
      const blocked = bookedData?.kebaya?.[prod.code]?.blockedDates || [];
      if (days.some((d) => blocked.includes(d))) return false;
    }
    return true;
  });

  const filteredHeels = allHeels.filter((item) => {
    if (!searchTerm) return true;
    const q = searchTerm.toLowerCase();
    return item.name.toLowerCase().includes(q) || item.code.toLowerCase().includes(q);
  });

  const totalPages = Math.ceil(filteredKebaya.length / itemsPerPage);
  const currentKebaya = filteredKebaya.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('Semua');
    setSelectedDate(null);
  };

  return (
    <div className="w-full bg-[#FAF7F2] min-h-screen pb-24">
      {/* HEADER */}
      <div className="bg-[#2C221E] py-16 sm:py-20 px-4 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 bg-[#C8A46B]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-[0.25em] text-[#D6B88A] font-bold mb-2">Kebaya Fatma Catalog</p>
          <h1 className="text-3xl sm:text-5xl font-serif text-white mb-3">Koleksi Kebaya & Heels</h1>
          <p className="text-[#D6C7B6] text-sm sm:text-base font-light">
            Pilih kebaya favoritmu, cek ketersediaan tanggal acara, dan tambahkan heels yang ready di tanggal tersebut.
          </p>

          {/* TAB SWITCHER */}
          <div className="inline-flex bg-white/10 p-1.5 rounded-full border border-white/15 mt-7">
            <button
              onClick={() => setActiveCatalog('kebaya')}
              className={`px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold transition ${
                activeCatalog === 'kebaya' ? 'bg-[#C8A46B] text-[#2C221E] shadow' : 'text-[#EFE6D5] hover:text-white'
              }`}
            >
              Kebaya ({allKebaya.length})
            </button>
            <button
              onClick={() => setActiveCatalog('heels')}
              className={`px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold transition ${
                activeCatalog === 'heels' ? 'bg-[#C8A46B] text-[#2C221E] shadow' : 'text-[#EFE6D5] hover:text-white'
              }`}
            >
              Heels Add-On ({allHeels.length})
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-8 relative z-20">
        {/* FILTER BAR */}
        <div className="bg-white p-4 sm:p-6 rounded-3xl shadow-lg shadow-[#2C221E]/5 border border-[#E8DCC8] mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-3 items-center">
            <div className="relative w-full flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9A7B4F]" size={18} />
              <input
                type="text"
                placeholder={activeCatalog === 'kebaya' ? "Cari nama kebaya atau kode (misal: M01, Pink)..." : "Cari model atau kode heels..."}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-[#FAF7F2] border border-[#E8DCC8] rounded-2xl text-sm outline-none focus:ring-2 focus:ring-[#C8A46B]"
              />
            </div>

            {activeCatalog === 'kebaya' && (
              <>
                <div className="flex items-center w-full md:w-64 bg-[#FAF7F2] border border-[#E8DCC8] rounded-2xl px-3.5 py-2.5">
                  <Filter size={18} className="text-[#9A7B4F] mr-2 shrink-0" />
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full bg-transparent text-sm font-semibold text-[#2C221E] outline-none"
                  >
                    <option value="Semua">Semua Seri</option>
                    {kebayaCategories.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center w-full md:w-64 bg-[#FAF7F2] border border-[#E8DCC8] rounded-2xl px-3.5 py-2.5 relative">
                  <CalIcon size={18} className="text-[#9A7B4F] mr-2 shrink-0" />
                  <DatePicker
                    selected={selectedDate}
                    onChange={(date) => setSelectedDate(date)}
                    placeholderText={isLoadingDB ? "Memuat jadwal..." : "Cek Tanggal Ready..."}
                    disabled={isLoadingDB}
                    minDate={new Date()}
                    className="w-full bg-transparent text-sm font-semibold text-[#2C221E] outline-none cursor-pointer"
                  />
                  {selectedDate && (
                    <button onClick={() => setSelectedDate(null)} className="text-gray-400 hover:text-red-500">
                      <X size={16} />
                    </button>
                  )}
                </div>
              </>
            )}

            {(searchTerm || selectedCategory !== 'Semua' || selectedDate) && (
              <button onClick={resetFilters} className="text-xs font-bold text-red-600 bg-red-50 px-4 py-3 rounded-xl hover:bg-red-100 shrink-0">
                Reset
              </button>
            )}
          </div>
        </div>

        {/* === KATALOG KEBAYA === */}
        {activeCatalog === 'kebaya' && (
          <>
            {currentKebaya.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-[#DCC7A6]">
                <h3 className="text-xl font-serif text-[#2C221E] mb-2">Kebaya tidak ditemukan</h3>
                <p className="text-sm text-[#6B5B50]">Coba ganti kata kunci atau pilih tanggal acara lain.</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-7">
                {currentKebaya.map((prod) => (
                  <div
                    key={prod.code}
                    className="bg-white rounded-3xl p-2.5 sm:p-3.5 border border-[#EFE4D3] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col group"
                  >
                    <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#F5ECE0]">
                      <img
                        src={prod.images[0]}
                        alt={prod.name}
                        loading="lazy"
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                      />
                      <span className="absolute top-2.5 left-2.5 bg-white/90 backdrop-blur px-2.5 py-1 rounded-full text-[10px] font-bold text-[#2C221E] flex items-center gap-1 shadow-sm">
                        <Sparkles size={10} className="text-[#C8A46B]" /> {prod.code}
                      </span>
                    </div>

                    <div className="p-2 sm:p-3 flex-grow flex flex-col justify-between">
                      <div>
                        <p className="text-[10px] font-bold text-[#9A7B4F] uppercase tracking-wider mb-0.5">
                          {prod.category}
                        </p>
                        <h3 className="font-serif font-bold text-[#2C221E] text-sm sm:text-lg leading-snug mb-2">
                          {prod.name}
                        </h3>
                        <span className="inline-block bg-[#FAF7F2] border border-[#E8DCC8] text-[#2C221E] text-xs font-bold px-2.5 py-1 rounded-lg">
                          Mulai {prod.priceStart}
                        </span>
                      </div>

                      <Link
                        to={`/produk/${prod.code}`}
                        className="mt-4 flex items-center justify-center gap-1.5 w-full bg-[#2C221E] hover:bg-[#9A7B4F] text-white py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-bold transition"
                      >
                        Detail & Order <ArrowRight size={15} />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* PAGINATION */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-4 mt-12">
                <button
                  onClick={() => { setCurrentPage((p) => Math.max(p - 1, 1)); window.scrollTo({ top: 250, behavior: 'smooth' }); }}
                  disabled={currentPage === 1}
                  className="flex items-center gap-1 px-4 py-2.5 bg-white border border-[#E8DCC8] rounded-xl text-sm font-bold disabled:opacity-40"
                >
                  <ChevronLeft size={16} /> Prev
                </button>
                <span className="text-sm font-semibold text-[#5A4B42]">
                  Hal <strong className="text-[#9A7B4F]">{currentPage}</strong> / {totalPages}
                </span>
                <button
                  onClick={() => { setCurrentPage((p) => Math.min(p + 1, totalPages)); window.scrollTo({ top: 250, behavior: 'smooth' }); }}
                  disabled={currentPage === totalPages}
                  className="flex items-center gap-1 px-4 py-2.5 bg-white border border-[#E8DCC8] rounded-xl text-sm font-bold disabled:opacity-40"
                >
                  Next <ChevronRight size={16} />
                </button>
              </div>
            )}
          </>
        )}

        {/* === KATALOG HEELS (INFO ONLY — ORDER LEWAT KEBAYA) === */}
        {activeCatalog === 'heels' && (
          <div>
            <div className="bg-[#EFE6D5] border border-[#DCC7A6] rounded-2xl p-4 mb-7 flex items-start gap-3">
              <Info size={20} className="text-[#9A7B4F] shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm text-[#2C221E]">
                <strong>Cara Order Heels:</strong> Silakan pilih produk <strong>Kebaya</strong> terlebih dahulu, lalu pilih tanggal sewa. Setelah tanggal dipilih, akan muncul tombol <strong>"Tambah Sewa Heels"</strong> yang menampilkan heels & size yang ready di tanggal acaramu!
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {filteredHeels.map((item) => (
                <div key={item.code} className="bg-white rounded-3xl p-3 border border-[#EFE4D3] shadow-sm flex flex-col">
                  <div className="aspect-square rounded-2xl overflow-hidden bg-[#FAF7F2] mb-3 relative">
                    <img src={item.image} alt={item.name} loading="lazy" className="w-full h-full object-cover" />
                    <span className="absolute top-2.5 right-2.5 bg-[#2C221E]/85 text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
                      {item.height}
                    </span>
                  </div>
                  <div className="px-1 flex-grow flex flex-col justify-between">
                    <div>
                      <p className="text-[10px] font-bold text-[#9A7B4F] uppercase tracking-wider">{item.code}</p>
                      <h3 className="font-serif font-bold text-[#2C221E] text-base sm:text-lg mb-1">{item.name}</h3>
                      <p className="text-xs font-bold text-[#2C221E] mb-2">{item.price} <span className="font-normal text-[#7D6C60]">/ 3 Hari</span></p>
                      <div className="flex flex-wrap gap-1.5">
                        {item.sizes.map((sz) => (
                          <span key={sz} className="text-[10px] font-bold bg-[#FAF7F2] border border-[#E8DCC8] px-2 py-0.5 rounded-md text-[#5A4B42]">
                            {sz}
                          </span>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => setActiveCatalog('kebaya')}
                      className="mt-4 w-full py-2.5 rounded-xl bg-[#FAF7F2] hover:bg-[#EFE6D5] border border-[#DCC7A6] text-[#2C221E] text-xs font-bold transition"
                    >
                      Pilih Kebaya untuk Add-On
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}