import { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { format, addDays } from "date-fns";
import { CalendarCheck, ArrowLeft, Tag, Sparkles, Check, Plus, X, AlertCircle } from 'lucide-react';
import { kebayaData, heelsData, BUSINESS_INFO, WEB_APP_URL } from '../data/products';

const parseLocalDate = (dateStr) => {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d);
};

export default function DetailProduk() {
  const { code } = useParams();
  const decodedCode = decodeURIComponent(code || '').trim();
  const product = kebayaData[decodedCode];

  const [apiData, setApiData] = useState({ kebaya: {}, heels: {} });
  const [isLoadingDB, setIsLoadingDB] = useState(true);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedPackage, setSelectedPackage] = useState(0);
  const [notif, setNotif] = useState({ type: '', message: '' });

  // State Add-On Heels
  const [showAddHeels, setShowAddHeels] = useState(false);
  const [selectedHeels, setSelectedHeels] = useState(null); // { code, name, size, price }

  useEffect(() => {
    setIsLoadingDB(true);
    fetch(`${WEB_APP_URL}?t=${Date.now()}`)
      .then((res) => res.json())
      .then((data) => {
        setApiData(data || { kebaya: {}, heels: {} });
        setIsLoadingDB(false);
      })
      .catch(() => setIsLoadingDB(false));
  }, [decodedCode]);

  // Pencocokan kode case-insensitive agar tetap terbaca walau beda huruf besar/kecil di Sheets
  const bookedKebayaDates = useMemo(() => {
    const kebayaMap = apiData?.kebaya || {};
    if (kebayaMap[decodedCode]?.blockedDates) {
      return kebayaMap[decodedCode].blockedDates;
    }
    const matchedKey = Object.keys(kebayaMap).find(
      (k) => k.trim().toLowerCase() === decodedCode.toLowerCase()
    );
    return matchedKey ? kebayaMap[matchedKey]?.blockedDates || [] : [];
  }, [apiData, decodedCode]);

  const excludeDateObjects = useMemo(
    () => bookedKebayaDates.map(parseLocalDate),
    [bookedKebayaDates]
  );

  if (!product) {
    return (
      <div className="p-20 text-center">
        <p className="text-xl font-serif text-[#2C221E] mb-4">Produk tidak ditemukan.</p>
        <Link to="/koleksi" className="text-sm font-bold text-[#9A7B4F] underline">
          Kembali ke Katalog
        </Link>
      </div>
    );
  }

  const handleDateSelect = (date) => {
    const selected3Days = [0, 1, 2].map((i) => format(addDays(date, i), 'yyyy-MM-dd'));
    if (selected3Days.some((d) => bookedKebayaDates.includes(d))) {
      setNotif({
        type: 'error',
        message: 'Rentang sewa 3 hari bentrok dengan jadwal lain. Silakan pilih tanggal lain.',
      });
      setSelectedDate(null);
      setShowAddHeels(false);
      setSelectedHeels(null);
    } else {
      setNotif({ type: 'success', message: '' });
      setSelectedDate(date);
      setSelectedHeels(null);
    }
  };

  // Cek ketersediaan size heels di 3 hari yang dipilih
  const getReadyHeelsForDate = () => {
    if (!selectedDate) return [];
    const selected3Days = [0, 1, 2].map((i) => format(addDays(selectedDate, i), 'yyyy-MM-dd'));
    const heelsMap = apiData?.heels || {};

    return Object.entries(heelsData)
      .map(([hCode, hData]) => {
        const availableSizes = hData.sizes.filter((sz) => {
          const targetKey = `${hCode}-${sz}`.toLowerCase();
          const matchedKey = Object.keys(heelsMap).find(
            (k) => k.trim().toLowerCase() === targetKey
          );
          const blocked = matchedKey ? heelsMap[matchedKey]?.blockedDates || [] : [];
          return !selected3Days.some((d) => blocked.includes(d));
        });
        return { code: hCode, ...hData, availableSizes };
      })
      .filter((h) => h.availableSizes.length > 0);
  };

  const readyHeels = getReadyHeelsForDate();

  const handlePesanWA = () => {
    if (!selectedDate) {
      return setNotif({ type: 'error', message: 'Pilih tanggal pengambilan terlebih dahulu ya!' });
    }
    const months = [
      "Januari", "Februari", "Maret", "April", "Mei", "Juni",
      "Juli", "Agustus", "September", "Oktober", "November", "Desember"
    ];
    const startStr = `${selectedDate.getDate()} ${months[selectedDate.getMonth()]} ${selectedDate.getFullYear()}`;
    const endD = addDays(selectedDate, 2);
    const endStr = `${endD.getDate()} ${months[endD.getMonth()]} ${endD.getFullYear()}`;

    const pkg = product.packages[selectedPackage];
    let textWa =
      `Halo Admin Kebaya Fatma! Saya ingin booking:%0A` +
      `• Kode Kebaya: ${decodedCode}%0A` +
      `• Produk: ${product.name}%0A` +
      `• Paket: ${pkg.label} (${pkg.price})%0A` +
      `• Tanggal Sewa (3 Hari): ${startStr} s/d ${endStr}`;

    if (selectedHeels) {
      textWa += `%0A• Add-On Heels: ${selectedHeels.name} (${selectedHeels.code}) - Size ${selectedHeels.size} (${selectedHeels.price})`;
    }

    textWa += `%0A%0AApakah jadwal tersebut masih available?`;
    window.open(`https://wa.me/${BUSINESS_INFO.waNumber}?text=${textWa}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <Link
          to="/koleksi"
          className="inline-flex items-center gap-2 text-[#5A4B42] hover:text-[#9A7B4F] font-bold mb-6 uppercase text-xs tracking-widest transition"
        >
          <ArrowLeft size={16} /> Kembali ke Katalog
        </Link>

        <div className="bg-white rounded-[2rem] shadow-xl shadow-[#2C221E]/5 border border-[#E8DCC8] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* FOTO PRODUK */}
          <div className="lg:col-span-5 bg-[#F5ECE0] relative min-h-[420px] lg:min-h-full">
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* DETAIL & BOOKING */}
          <div className="lg:col-span-7 p-6 sm:p-10 space-y-6">
            <div>
              <div className="flex flex-wrap gap-2 mb-3">
                <span className="px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider rounded-full bg-[#F5ECE0] text-[#9A7B4F] border border-[#E8DCC8]">
                  {product.category}
                </span>
                <span className="inline-flex items-center gap-1 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider rounded-full bg-[#FAF7F2] text-[#2C221E] border border-[#E8DCC8]">
                  <Tag size={11} /> Kode: {decodedCode}
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-serif text-[#2C221E] mb-1">{product.name}</h1>
              <p className="text-sm text-[#7D6C60]">Durasi sewa 3 hari • Bersih & wangi siap pakai</p>
            </div>

            {/* SPESIFIKASI */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#FAF7F2] p-4 rounded-2xl border border-[#EFE4D3] text-xs sm:text-sm">
              <div>
                <p className="text-[10px] uppercase font-bold text-[#9A7B4F] tracking-wider">Detail Ukuran</p>
                <p className="font-semibold text-[#2C221E] mt-0.5">{product.ld}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-[#9A7B4F] tracking-wider">Pemakaian</p>
                <p className="font-semibold text-[#2C221E] mt-0.5">{product.type}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-[#9A7B4F] tracking-wider">Kamisol / Manset</p>
                <p className="font-semibold text-[#2C221E] mt-0.5">{product.kamisol}</p>
              </div>
            </div>

            {/* PILIH PAKET SEWA */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#2C221E] mb-2.5">
                1. Pilih Paket Sewa
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {product.packages.map((pkg, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedPackage(idx)}
                    className={`p-3.5 rounded-2xl border text-left transition ${
                      selectedPackage === idx
                        ? 'bg-[#2C221E] text-white border-[#2C221E] shadow-md'
                        : 'bg-white text-[#2C221E] border-[#E8DCC8] hover:bg-[#FAF7F2]'
                    }`}
                  >
                    <p className="text-xs opacity-85">{pkg.label}</p>
                    <p className="text-base font-bold mt-0.5">{pkg.price}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* PILIH TANGGAL SEWA */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#2C221E] mb-1">
                2. Pilih Tanggal Pengambilan (Sewa 3 Hari)
              </h3>
              <p className="text-xs text-[#7D6C60] mb-3">
                Tanggal <span className="text-red-600 line-through font-bold">merah tercoret</span> sudah terbooking.
              </p>

              <div className="bg-[#FAF7F2] border border-[#EFE4D3] rounded-2xl p-4 flex flex-col items-center">
                {isLoadingDB ? (
                  <p className="text-xs text-[#7D6C60] py-10 animate-pulse">Memuat ketersediaan jadwal...</p>
                ) : (
                  <DatePicker
                    selected={selectedDate}
                    onChange={handleDateSelect}
                    inline
                    minDate={new Date()}
                    excludeDates={excludeDateObjects}
                    dayClassName={(date) =>
                      bookedKebayaDates.includes(format(date, 'yyyy-MM-dd'))
                        ? "!bg-red-100 !text-red-600 !line-through !font-bold rounded-full cursor-not-allowed"
                        : "rounded-full"
                    }
                  />
                )}
              </div>

              {notif.type === 'error' && (
                <div className="mt-3 p-3.5 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2 text-xs font-semibold text-red-700">
                  <AlertCircle size={16} className="shrink-0" /> {notif.message}
                </div>
              )}

              {selectedDate && (
                <div className="mt-3 p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-3">
                  <CalendarCheck className="text-emerald-700 shrink-0" size={20} />
                  <div>
                    <p className="text-sm font-bold text-emerald-950">Jadwal Kebaya Tersedia!</p>
                    <p className="text-xs text-emerald-800">
                      Masa Sewa 3 Hari: <strong>{format(selectedDate, 'dd MMM yyyy')}</strong> s/d{' '}
                      <strong>{format(addDays(selectedDate, 2), 'dd MMM yyyy')}</strong> (Kembali max jam 12.00)
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* FITUR ADD-ON HEELS SETELAH PILIH TANGGAL */}
            {selectedDate && (
              <div className="border-t border-[#EFE4D3] pt-5">
                {!showAddHeels ? (
                  <button
                    onClick={() => setShowAddHeels(true)}
                    className="w-full py-3.5 px-5 rounded-2xl border-2 border-dashed border-[#C8A46B] bg-[#FAF7F2] hover:bg-[#F5ECE0] text-[#2C221E] font-bold text-sm flex items-center justify-center gap-2 transition"
                  >
                    <Plus size={18} className="text-[#9A7B4F]" /> Mau Tambah Sewa Heels? (+Rp 50.000)
                  </button>
                ) : (
                  <div className="bg-[#FAF7F2] border border-[#E8DCC8] rounded-2xl p-4 sm:p-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-serif font-bold text-lg text-[#2C221E] flex items-center gap-1.5">
                          <Sparkles size={16} className="text-[#C8A46B]" /> Heels Ready di Tanggal Pilihanmu
                        </h4>
                        <p className="text-xs text-[#7D6C60]">
                          Klik ukuran yang tersedia untuk menambahkan (+Rp 50.000 / 3 Hari)
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          setShowAddHeels(false);
                          setSelectedHeels(null);
                        }}
                        className="text-xs font-bold text-gray-500 hover:text-red-600 flex items-center gap-1"
                      >
                        <X size={15} /> Batal
                      </button>
                    </div>

                    {readyHeels.length === 0 ? (
                      <p className="text-xs text-center text-gray-500 py-4">
                        Mohon maaf, semua heels sudah terbooking pada tanggal tersebut.
                      </p>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-80 overflow-y-auto pr-1">
                        {readyHeels.map((h) => (
                          <div
                            key={h.code}
                            className="bg-white p-3 rounded-xl border border-[#EFE4D3] flex gap-3 items-center"
                          >
                            <img
                              src={h.image}
                              alt={h.name}
                              className="w-16 h-16 rounded-lg object-cover shrink-0 bg-[#FAF7F2]"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-bold text-[#2C221E] truncate">{h.name}</p>
                              <p className="text-[10px] text-[#9A7B4F] font-semibold mb-1.5">
                                {h.code} • {h.height}
                              </p>
                              <div className="flex flex-wrap gap-1">
                                {h.availableSizes.map((sz) => {
                                  const isPicked =
                                    selectedHeels?.code === h.code && selectedHeels?.size === sz;
                                  return (
                                    <button
                                      key={sz}
                                      onClick={() =>
                                        setSelectedHeels(
                                          isPicked
                                            ? null
                                            : { code: h.code, name: h.name, size: sz, price: h.price }
                                        )
                                      }
                                      className={`px-2 py-0.5 rounded text-[11px] font-bold border transition ${
                                        isPicked
                                          ? 'bg-[#2C221E] text-white border-[#2C221E]'
                                          : 'bg-[#FAF7F2] text-[#2C221E] border-[#DCC7A6] hover:bg-[#EFE6D5]'
                                      }`}
                                    >
                                      {sz}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {selectedHeels && (
                      <div className="bg-[#EFE6D5] border border-[#C8A46B] rounded-xl p-3 flex items-center justify-between text-xs font-bold text-[#2C221E]">
                        <span className="flex items-center gap-1.5">
                          <Check size={15} className="text-[#9A7B4F]" /> Terpilih: {selectedHeels.name} (Size {selectedHeels.size})
                        </span>
                        <button onClick={() => setSelectedHeels(null)} className="text-red-600 underline">
                          Hapus
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* TOMBOL BOOKING WHATSAPP */}
            <button
              onClick={handlePesanWA}
              className="w-full bg-[#2C221E] hover:bg-[#9A7B4F] text-white py-4 rounded-2xl font-bold text-base tracking-wide shadow-xl shadow-[#2C221E]/15 transition-all hover:-translate-y-0.5"
            >
              Booking Sekarang via WhatsApp
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}