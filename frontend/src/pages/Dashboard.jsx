import { useState, useEffect, useMemo } from 'react';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { format, addDays } from "date-fns";
import { ShieldCheck, Search, Calendar as CalIcon, User, Info, History, Filter, AlertCircle, Sparkles } from 'lucide-react';
import { kebayaData, heelsData, WEB_APP_URL } from '../data/products';

const parseLocalDate = (dateStr) => {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d);
};

export default function Dashboard() {
  const [isLogin, setIsLogin] = useState(false);
  const [pin, setPin] = useState('');
  const [apiData, setApiData] = useState({ kebaya: {}, heels: {} });
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('input');

  // Mode Order: 'both' (Kebaya + Heels sekaligus) | 'kebaya' | 'heels'
  const [orderMode, setOrderMode] = useState('both');
  const [searchKebaya, setSearchKebaya] = useState('');
  const [dateError, setDateError] = useState('');

  const [form, setForm] = useState({
    kebayaCode: 'M01',
    heelsCode: 'STC SILVER',
    heelsSize: '38',
    name: '',
    phone: '',
    note: '',
    eventDate: null,
  });

  // State Daftar Klien
  const [searchClient, setSearchClient] = useState('');
  const [filterType, setFilterType] = useState('semua');
  const [viewHistory, setViewHistory] = useState(false);

  const includeKebaya = orderMode === 'both' || orderMode === 'kebaya';
  const includeHeels = orderMode === 'both' || orderMode === 'heels';

  useEffect(() => {
    if (isLogin) fetchData();
  }, [isLogin]);

  const filteredKebayaEntries = useMemo(() => {
    const q = searchKebaya.toLowerCase();
    return Object.entries(kebayaData).filter(
      ([code, data]) => code.toLowerCase().includes(q) || data.name.toLowerCase().includes(q)
    );
  }, [searchKebaya]);

  useEffect(() => {
    if (filteredKebayaEntries.length > 0) {
      const stillValid = filteredKebayaEntries.some(([c]) => c === form.kebayaCode);
      if (!stillValid) {
        setForm((prev) => ({ ...prev, kebayaCode: filteredKebayaEntries[0][0] }));
      }
    }
  }, [filteredKebayaEntries]);

  useEffect(() => {
    const sizes = heelsData[form.heelsCode]?.sizes || [];
    if (!sizes.includes(form.heelsSize) && sizes.length > 0) {
      setForm((prev) => ({ ...prev, heelsSize: sizes[0] }));
    }
  }, [form.heelsCode]);

  const fetchData = () => {
    setIsLoading(true);
    fetch(`${WEB_APP_URL}?t=${Date.now()}`)
      .then((res) => res.json())
      .then((data) => {
        setApiData(data || { kebaya: {}, heels: {} });
        setIsLoading(false);
      })
      .catch(() => setIsLoading(false));
  };

  const kebayaBlockedDates = useMemo(
    () => (includeKebaya ? apiData?.kebaya?.[form.kebayaCode]?.blockedDates || [] : []),
    [apiData, includeKebaya, form.kebayaCode]
  );

  const heelsBlockedDates = useMemo(() => {
    if (!includeHeels) return [];
    const hKey = `${form.heelsCode}-${form.heelsSize}`;
    return apiData?.heels?.[hKey]?.blockedDates || [];
  }, [apiData, includeHeels, form.heelsCode, form.heelsSize]);

  const activeBlockedDates = useMemo(() => {
    return Array.from(new Set([...kebayaBlockedDates, ...heelsBlockedDates]));
  }, [kebayaBlockedDates, heelsBlockedDates]);

  const excludeDateObjects = useMemo(
    () => activeBlockedDates.map(parseLocalDate),
    [activeBlockedDates]
  );

  useEffect(() => {
    if (!form.eventDate) {
      setDateError('');
      return;
    }
    const selected3Days = [0, 1, 2].map((i) => format(addDays(form.eventDate, i), 'yyyy-MM-dd'));
    const conflictKebaya = includeKebaya && selected3Days.some((d) => kebayaBlockedDates.includes(d));
    const conflictHeels = includeHeels && selected3Days.some((d) => heelsBlockedDates.includes(d));

    if (conflictKebaya || conflictHeels) {
      const alasan = [
        conflictKebaya ? `Kebaya ${form.kebayaCode}` : null,
        conflictHeels ? `Heels ${form.heelsCode} (Size ${form.heelsSize})` : null,
      ]
        .filter(Boolean)
        .join(' & ');

      setDateError(`Tanggal yang dipilih bentrok pada: ${alasan}. Silakan pilih tanggal lain atau ganti produk/size.`);
    } else {
      setDateError('');
    }
  }, [form.eventDate, kebayaBlockedDates, heelsBlockedDates, includeKebaya, includeHeels]);

  // === PINDAH KE ATAS SEBELUM if (!isLogin) ===
  const displayBookings = useMemo(() => {
    const rawItems = [];
    Object.values(apiData.kebaya || {}).forEach((obj) => {
      (obj.details || []).forEach((d) => rawItems.push({ ...d, itemType: 'kebaya' }));
    });
    Object.values(apiData.heels || {}).forEach((obj) => {
      (obj.details || []).forEach((d) => rawItems.push({ ...d, itemType: 'heels' }));
    });

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const baseFiltered = rawItems
      .filter((b) => (b.name || '').toLowerCase().includes(searchClient.toLowerCase()))
      .filter((b) => {
        const d = new Date(b.dateISO || b.bookingStart);
        return viewHistory ? d < today : d >= today;
      });

    if (filterType !== 'semua') {
      return baseFiltered
        .filter((b) => b.itemType === filterType)
        .map((item, idx) => ({
          groupKey: `${item.id || idx}-${item.itemType}`,
          name: item.name,
          phone: item.phone,
          bookingStart: item.bookingStart,
          blocks: item.blocks,
          dateISO: item.dateISO,
          note: item.note,
          items: [item],
        }))
        .sort((a, b) => {
          const da = new Date(a.dateISO || a.bookingStart);
          const db = new Date(b.dateISO || b.bookingStart);
          return viewHistory ? db - da : da - db;
        });
    }

    const groupedMap = new Map();
    baseFiltered.forEach((item, idx) => {
      const idStr = String(item.id || '').trim();
      const baseId = idStr ? idStr.replace(/^(KB|HL)-/, '') : `single-${idx}`;

      if (!groupedMap.has(baseId)) {
        const cleanNote = String(item.note || '')
          .replace(/\s*\|\s*(\+Heels|Sepaket Kebaya).*$/i, '')
          .replace(/^(\+Heels|Sepaket Kebaya).*$/i, '')
          .trim();

        groupedMap.set(baseId, {
          groupKey: baseId,
          name: item.name,
          phone: item.phone,
          bookingStart: item.bookingStart,
          blocks: item.blocks,
          dateISO: item.dateISO,
          note: cleanNote === '-' ? '' : cleanNote,
          items: [item],
        });
      } else {
        groupedMap.get(baseId).items.push(item);
      }
    });

    return Array.from(groupedMap.values()).sort((a, b) => {
      const da = new Date(a.dateISO || a.bookingStart);
      const db = new Date(b.dateISO || b.bookingStart);
      return viewHistory ? db - da : da - db;
    });
  }, [apiData, filterType, searchClient, viewHistory]);

  const isHeelsSizeBlocked = (hCode, sz) => {
    if (!form.eventDate) return false;
    const selected3Days = [0, 1, 2].map((i) => format(addDays(form.eventDate, i), 'yyyy-MM-dd'));
    const blocked = apiData?.heels?.[`${hCode}-${sz}`]?.blockedDates || [];
    return selected3Days.some((d) => blocked.includes(d));
  };

  const handleDateChange = (date) => {
    if (!date) return;
    const selected3Days = [0, 1, 2].map((i) => format(addDays(date, i), 'yyyy-MM-dd'));
    const conflictKebaya = includeKebaya && selected3Days.some((d) => kebayaBlockedDates.includes(d));
    const conflictHeels = includeHeels && selected3Days.some((d) => heelsBlockedDates.includes(d));

    if (conflictKebaya || conflictHeels) {
      const alasan = [
        conflictKebaya ? `Kebaya ${form.kebayaCode}` : null,
        conflictHeels ? `Heels ${form.heelsCode} (Size ${form.heelsSize})` : null,
      ]
        .filter(Boolean)
        .join(' & ');

      setDateError(`Rentang sewa 3 hari bentrok di ${alasan}.`);
      setForm((prev) => ({ ...prev, eventDate: null }));
    } else {
      setDateError('');
      setForm((prev) => ({ ...prev, eventDate: date }));
    }
  };

  // === EARLY RETURN LOGIN (AMAN SETELAH SEMUA HOOK) ===
  if (!isLogin) {
    return (
      <div className="flex justify-center items-center min-h-[75vh] bg-[#FAF7F2] px-4">
        <div className="bg-white p-8 rounded-3xl shadow-xl max-w-sm w-full border border-[#E8DCC8] text-center">
          <ShieldCheck size={48} className="text-[#C8A46B] mx-auto mb-3" />
          <h2 className="text-2xl font-serif text-[#2C221E] mb-5">Admin Kebaya Fatma</h2>
          <input
            type="password"
            placeholder="Masukkan PIN Admin"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && pin === 'adminfatma' && setIsLogin(true)}
            className="w-full p-3.5 border border-[#E8DCC8] rounded-xl mb-4 text-center tracking-widest outline-none focus:ring-2 focus:ring-[#C8A46B] bg-[#FAF7F2]"
          />
          <button
            onClick={() => {
              if (pin === 'adminfatma') setIsLogin(true);
              else alert("PIN salah!");
            }}
            className="w-full bg-[#2C221E] text-white p-3.5 rounded-xl font-bold hover:bg-[#9A7B4F] transition"
          >
            Masuk Dashboard
          </button>
        </div>
      </div>
    );
  }

  const handleSimpan = () => {
    if (!form.eventDate || !form.name) {
      return alert("Lengkapi Nama Klien dan Tanggal Mulai Sewa terlebih dahulu!");
    }
    if (dateError) {
      return alert("Masih ada bentrok jadwal! Silakan ganti tanggal atau produk/size yang tersedia.");
    }

    const datesToBlock = [0, 1, 2].map((i) => format(addDays(form.eventDate, i), 'yyyy-MM-dd'));
    const startBlock = form.eventDate;
    const endBlock = addDays(form.eventDate, 2);
    const idNow = new Date().getTime();

    const payload = {};

    if (includeKebaya) {
      payload.kebaya = {
        code: form.kebayaCode,
        dates: datesToBlock,
        detail: {
          id: `KB-${idNow}`,
          productName: kebayaData[form.kebayaCode].name,
          name: form.name,
          phone: form.phone,
          note:
            (form.note ? form.note : '') +
            (includeHeels ? `${form.note ? ' | ' : ''}+Heels ${form.heelsCode} (Size ${form.heelsSize})` : ''),
          bookingStart: format(startBlock, 'dd MMM yyyy'),
          dateISO: startBlock.toISOString(),
          blocks: `${format(startBlock, 'dd/MM')} - ${format(endBlock, 'dd/MM')}`,
        },
      };
    }

    if (includeHeels) {
      payload.heels = {
        code: form.heelsCode,
        size: form.heelsSize,
        dates: datesToBlock,
        detail: {
          id: `HL-${idNow}`,
          productName: heelsData[form.heelsCode].name,
          name: form.name,
          phone: form.phone,
          note:
            (form.note ? form.note : '') +
            (includeKebaya ? `${form.note ? ' | ' : ''}Sepaket Kebaya ${form.kebayaCode}` : ''),
          bookingStart: format(startBlock, 'dd MMM yyyy'),
          dateISO: startBlock.toISOString(),
          blocks: `${format(startBlock, 'dd/MM')} - ${format(endBlock, 'dd/MM')}`,
        },
      };
    }

    setIsLoading(true);
    fetch(WEB_APP_URL, { method: 'POST', body: JSON.stringify(payload) })
      .then(() => {
        const msg =
          orderMode === 'both'
            ? "Berhasil! Jadwal Kebaya & Heels untuk klien ini sudah tersimpan sekaligus (blokir 3 hari)."
            : "Jadwal berhasil disimpan & diblokir 3 hari!";
        alert(msg);
        setForm({ ...form, name: '', phone: '', note: '', eventDate: null });
        setSearchKebaya('');
        setDateError('');
        fetchData();
      })
      .catch(() => {
        alert("Gagal menyimpan. Cek koneksi / URL Apps Script.");
        setIsLoading(false);
      });
  };

  return (
    <div className="max-w-6xl mx-auto py-10 px-4 min-h-screen">
      {/* TABS UTAMA */}
      <div className="flex flex-col sm:flex-row gap-2 mb-8 bg-white p-2 rounded-2xl border border-[#E8DCC8] w-full sm:w-max mx-auto shadow-sm">
        <button
          onClick={() => setActiveTab('input')}
          className={`px-6 py-2.5 rounded-xl font-bold text-sm transition ${
            activeTab === 'input' ? 'bg-[#2C221E] text-white' : 'text-[#5A4B42] hover:bg-[#FAF7F2]'
          }`}
        >
          1. Input Jadwal Baru
        </button>
        <button
          onClick={() => setActiveTab('list')}
          className={`px-6 py-2.5 rounded-xl font-bold text-sm transition ${
            activeTab === 'list' ? 'bg-[#2C221E] text-white' : 'text-[#5A4B42] hover:bg-[#FAF7F2]'
          }`}
        >
          2. Daftar Jadwal Klien
        </button>
      </div>

      <div className="bg-white rounded-[2rem] shadow-xl border border-[#E8DCC8] p-5 sm:p-8">
        {/* === VIEW 1: INPUT BOOKING === */}
        {activeTab === 'input' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-5">
              <div className="border-b border-[#EFE4D3] pb-3">
                <h3 className="text-xl font-serif text-[#2C221E]">Form Order Klien</h3>
                <p className="text-xs text-[#7D6C60] mt-0.5">
                  Pilih mode <strong>Kebaya + Heels</strong> agar cukup isi data klien 1x untuk memblokir keduanya.
                </p>
              </div>

              {/* 3 MODE PILIHAN CEPAT */}
              <div className="grid grid-cols-3 gap-2 bg-[#FAF7F2] p-1.5 rounded-2xl border border-[#E8DCC8]">
                {[
                  { id: 'both', label: 'Kebaya + Heels' },
                  { id: 'kebaya', label: 'Kebaya Saja' },
                  { id: 'heels', label: 'Heels Saja' },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setOrderMode(m.id)}
                    className={`py-2.5 px-2 rounded-xl text-xs sm:text-sm font-bold transition ${
                      orderMode === m.id
                        ? 'bg-[#2C221E] text-white shadow'
                        : 'text-[#5A4B42] hover:bg-white'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              {/* SECTION PILIH KEBAYA */}
              {includeKebaya && (
                <div className="p-4 bg-[#FAF7F2] rounded-2xl border border-[#EFE4D3] space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#9A7B4F] flex items-center gap-1">
                      <Sparkles size={13} /> Produk Kebaya
                    </span>
                    <input
                      type="text"
                      placeholder="Cari kode/nama..."
                      value={searchKebaya}
                      onChange={(e) => setSearchKebaya(e.target.value)}
                      className="w-40 px-2.5 py-1 text-xs bg-white border border-[#E8DCC8] rounded-lg outline-none focus:border-[#C8A46B]"
                    />
                  </div>
                  <div className="flex gap-3.5 items-center">
                    <img
                      src={kebayaData[form.kebayaCode]?.images[0]}
                      alt="preview"
                      className="w-16 h-20 rounded-xl object-cover border border-[#E8DCC8] shrink-0 bg-white"
                    />
                    <div className="flex-1">
                      <select
                        value={form.kebayaCode}
                        onChange={(e) => setForm({ ...form, kebayaCode: e.target.value })}
                        className="w-full p-2.5 bg-white border border-[#E8DCC8] rounded-xl text-sm font-semibold outline-none"
                      >
                        {filteredKebayaEntries.length > 0 ? (
                          filteredKebayaEntries.map(([c, d]) => (
                            <option key={c} value={c}>{c} - {d.name}</option>
                          ))
                        ) : (
                          <option value="">Tidak ditemukan...</option>
                        )}
                      </select>
                      <p className="text-[11px] text-[#7D6C60] mt-1">
                        {kebayaData[form.kebayaCode]?.ld} • Mulai {kebayaData[form.kebayaCode]?.priceStart}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* SECTION PILIH HEELS */}
              {includeHeels && (
                <div className="p-4 bg-[#FAF7F2] rounded-2xl border border-[#EFE4D3] space-y-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#9A7B4F] flex items-center gap-1">
                    <Sparkles size={13} /> Produk Heels {orderMode === 'both' ? '(Sekaligus)' : ''}
                  </span>
                  <div className="flex gap-3.5 items-start">
                    <img
                      src={heelsData[form.heelsCode]?.image}
                      alt="heels"
                      className="w-16 h-16 rounded-xl object-cover border border-[#E8DCC8] shrink-0 bg-white"
                    />
                    <div className="flex-1 space-y-2.5">
                      <select
                        value={form.heelsCode}
                        onChange={(e) => setForm({ ...form, heelsCode: e.target.value })}
                        className="w-full p-2.5 bg-white border border-[#E8DCC8] rounded-xl text-sm font-semibold outline-none"
                      >
                        {Object.entries(heelsData).map(([c, d]) => (
                          <option key={c} value={c}>{c} - {d.name}</option>
                        ))}
                      </select>

                      <div>
                        <p className="text-[10px] font-bold uppercase text-[#7D6C60] mb-1">
                          Pilih Size {form.eventDate ? '(Merah = Terbooking di tanggal ini)' : ''}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {(heelsData[form.heelsCode]?.sizes || []).map((sz) => {
                            const booked = isHeelsSizeBlocked(form.heelsCode, sz);
                            const active = form.heelsSize === sz;
                            return (
                              <button
                                key={sz}
                                type="button"
                                onClick={() => setForm({ ...form, heelsSize: sz })}
                                className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                                  booked
                                    ? 'bg-red-50 text-red-500 border-red-200 line-through'
                                    : active
                                    ? 'bg-[#2C221E] text-white border-[#2C221E]'
                                    : 'bg-white text-[#2C221E] border-[#DCC7A6] hover:bg-[#EFE6D5]'
                                }`}
                              >
                                {sz}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* DATA KLIEN */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="block text-xs font-bold text-[#5A4B42] mb-1">Nama Klien *</label>
                  <input
                    type="text"
                    placeholder="Nama penyewa"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full p-3 border border-[#E8DCC8] rounded-xl bg-[#FAF7F2] focus:bg-white outline-none text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#5A4B42] mb-1">No. WhatsApp</label>
                  <input
                    type="text"
                    placeholder="08..."
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full p-3 border border-[#E8DCC8] rounded-xl bg-[#FAF7F2] focus:bg-white outline-none text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#5A4B42] mb-1">Catatan (Paket / DP / Resize)</label>
                <input
                  type="text"
                  placeholder="Misal: Paket +Rok, DP 150k, resize pinggang"
                  value={form.note}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                  className="w-full p-3 border border-[#E8DCC8] rounded-xl bg-[#FAF7F2] focus:bg-white outline-none text-sm"
                />
              </div>
            </div>

            {/* KANAN: KALENDER BLOKIR PURE 3 HARI */}
            <div className="bg-[#FAF7F2] p-6 rounded-3xl border border-[#EFE4D3] flex flex-col justify-between space-y-5">
              <div>
                <h3 className="text-xl font-serif text-[#2C221E] border-b border-[#E8DCC8] pb-3 mb-2">
                  Jadwal Sewa (Pure 3 Hari)
                </h3>
                <p className="text-xs text-[#7D6C60] mb-4">
                  Tanggal <span className="text-red-500 line-through font-bold">merah tercoret</span> sudah terbooking pada{' '}
                  <strong>
                    {orderMode === 'both'
                      ? `Kebaya ${form.kebayaCode} atau Heels ${form.heelsCode} (${form.heelsSize})`
                      : orderMode === 'kebaya'
                      ? `Kebaya ${form.kebayaCode}`
                      : `Heels ${form.heelsCode} (${form.heelsSize})`}
                  </strong>.
                </p>

                <div className="flex justify-center bg-white p-4 rounded-2xl border border-[#E8DCC8]">
                  <DatePicker
                    selected={form.eventDate}
                    onChange={handleDateChange}
                    inline
                    excludeDates={excludeDateObjects}
                    dayClassName={(date) =>
                      activeBlockedDates.includes(format(date, 'yyyy-MM-dd'))
                        ? "!bg-red-100 !text-red-600 !line-through !font-bold rounded-full cursor-not-allowed"
                        : "rounded-full"
                    }
                  />
                </div>

                {dateError && (
                  <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-xl flex items-start gap-2 text-xs font-semibold text-red-700">
                    <AlertCircle size={16} className="shrink-0 mt-0.5" /> {dateError}
                  </div>
                )}

                {form.eventDate && !dateError && (
                  <div className="mt-4 p-4 bg-white border border-[#E8DCC8] rounded-2xl flex items-start gap-3">
                    <Info size={18} className="text-[#C8A46B] shrink-0 mt-0.5" />
                    <div className="text-xs space-y-1">
                      <p className="font-bold uppercase text-[#9A7B4F]">Ringkasan Blokir 3 Hari</p>
                      <p className="text-sm font-bold text-[#2C221E]">
                        {format(form.eventDate, 'dd MMM yyyy')} s/d {format(addDays(form.eventDate, 2), 'dd MMM yyyy')}
                      </p>
                      <p className="text-[#6B5B50]">
                        {includeKebaya && `• Kebaya ${form.kebayaCode}`}
                        {includeKebaya && includeHeels && <br />}
                        {includeHeels && `• Heels ${form.heelsCode} (Size ${form.heelsSize})`}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <button
                onClick={handleSimpan}
                disabled={isLoading || Boolean(dateError)}
                className="w-full bg-[#2C221E] hover:bg-[#9A7B4F] text-white py-4 rounded-xl font-bold shadow-lg disabled:opacity-50 transition"
              >
                {isLoading
                  ? 'Menyimpan...'
                  : orderMode === 'both'
                  ? 'Simpan Kebaya + Heels Sekaligus'
                  : 'Simpan & Blokir 3 Hari'}
              </button>
            </div>
          </div>
        )}

        {/* === VIEW 2: DAFTAR JADWAL KLIEN (SEPAKET DIGABUNG) === */}
        {activeTab === 'list' && (
          <div>
            <div className="flex flex-col md:flex-row justify-between items-center gap-3 mb-6 pb-4 border-b border-[#EFE4D3]">
              <div className="flex gap-2">
                {['semua', 'kebaya', 'heels'].map((ft) => (
                  <button
                    key={ft}
                    onClick={() => setFilterType(ft)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition ${
                      filterType === ft ? 'bg-[#2C221E] text-white' : 'bg-[#FAF7F2] text-[#5A4B42] border border-[#E8DCC8]'
                    }`}
                  >
                    {ft}
                  </button>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
                <div className="relative flex-1 sm:w-56">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9A7B4F]" />
                  <input
                    type="text"
                    placeholder="Cari nama klien..."
                    value={searchClient}
                    onChange={(e) => setSearchClient(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 border border-[#E8DCC8] rounded-xl text-sm outline-none"
                  />
                </div>
                <button
                  onClick={() => setViewHistory(!viewHistory)}
                  className="flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#FAF7F2] border border-[#DCC7A6] text-[#2C221E]"
                >
                  {viewHistory ? <Filter size={14} /> : <History size={14} />}
                  {viewHistory ? 'Lihat Aktif' : 'History'}
                </button>
              </div>
            </div>

            {isLoading ? (
              <p className="text-center py-10 text-sm text-[#7D6C60]">Memuat jadwal...</p>
            ) : displayBookings.length === 0 ? (
              <p className="text-center py-14 text-sm text-[#7D6C60] bg-[#FAF7F2] rounded-2xl border border-dashed border-[#DCC7A6]">
                Belum ada jadwal di kategori ini.
              </p>
            ) : (
              <div className="space-y-3">
                {displayBookings.map((group) => {
                  const isBundle = group.items.length > 1;
                  return (
                    <div
                      key={group.groupKey}
                      className="p-4 rounded-2xl border border-[#EFE4D3] bg-[#FAF7F2]/60 flex flex-col md:flex-row md:items-center justify-between gap-4"
                    >
                      {/* TANGGAL */}
                      <div className="flex items-center gap-3 md:w-52 shrink-0">
                        <div className="p-2.5 rounded-xl bg-white border border-[#E8DCC8] text-[#9A7B4F]">
                          <CalIcon size={18} />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-[#2C221E]">{group.bookingStart}</p>
                          <span className="text-[11px] font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded">
                            Blokir: {group.blocks}
                          </span>
                        </div>
                      </div>

                      {/* DATA KLIEN & ITEM */}
                      <div className="flex-1 space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="font-bold text-[#2C221E] flex items-center gap-1.5">
                            <User size={15} className="text-[#9A7B4F]" /> {group.name}
                          </p>
                          <span className="text-xs font-normal text-[#7D6C60]">({group.phone || '-'})</span>
                          {isBundle && (
                            <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                              Sepaket
                            </span>
                          )}
                        </div>

                        <div className="flex flex-col gap-1.5">
                          {group.items.map((sub, sIdx) => (
                            <div key={sIdx} className="flex flex-wrap items-center gap-2">
                              <span
                                className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full ${
                                  sub.itemType === 'heels'
                                    ? 'bg-[#EFE6D5] text-[#8A6B3F] border border-[#DCC7A6]'
                                    : 'bg-[#2C221E] text-white'
                                }`}
                              >
                                {sub.itemType === 'heels'
                                  ? `Heels • ${sub.code} (Size ${sub.size})`
                                  : `Kebaya • ${sub.code}`}
                              </span>
                              <span className="text-xs font-semibold text-[#5A4B42]">{sub.productName}</span>
                            </div>
                          ))}
                        </div>

                        {group.note && (
                          <p className="text-xs text-[#7D6C60] pt-0.5">Catatan: {group.note}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}