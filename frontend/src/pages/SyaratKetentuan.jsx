import { useState } from 'react';
import { ShieldAlert, CheckCircle2, AlertTriangle, CreditCard, Copy, Check, MessageCircle, Sparkles } from 'lucide-react';
import { BUSINESS_INFO } from '../data/products';

export default function SyaratKetentuan() {
  const [copied, setCopied] = useState(false);

  const copyRekening = () => {
    navigator.clipboard.writeText(BUSINESS_INFO.bank.number);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full min-h-screen bg-[#FAF7F2] py-14 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9A7B4F] mb-2">Informasi Penting</p>
          <h1 className="text-3xl sm:text-5xl font-serif text-[#2C221E] mb-3">Ketentuan Booking</h1>
          <p className="text-sm sm:text-base text-[#6B5B50] max-w-lg mx-auto">
            Mohon membaca seluruh ketentuan penyewaan Kebaya & Heels dengan teliti sebelum melakukan pembayaran DP.
          </p>
        </div>

        {/* REKENING CARD */}
        <div className="bg-[#2C221E] text-[#FAF7F2] rounded-3xl p-6 sm:p-8 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="p-3.5 rounded-2xl bg-white/10 text-[#D6B88A] hidden sm:block">
              <CreditCard size={28} />
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-[#D6B88A] font-bold">Rekening Resmi Bank {BUSINESS_INFO.bank.name}</p>
              <p className="text-2xl sm:text-3xl font-mono font-bold tracking-wider my-1">{BUSINESS_INFO.bank.number}</p>
              <p className="text-xs text-[#D6C7B6]">a.n. {BUSINESS_INFO.bank.holder}</p>
            </div>
          </div>
          <button
            onClick={copyRekening}
            className="inline-flex items-center gap-2 bg-[#C8A46B] hover:bg-[#D6B88A] text-[#2C221E] font-bold text-xs px-5 py-3 rounded-xl transition shrink-0"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? 'Nomor Tersalin!' : 'Salin No. Rekening'}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {/* KETENTUAN KEBAYA */}
          <section className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E8DCC8] shadow-sm">
            <h2 className="text-2xl font-serif font-bold text-[#2C221E] flex items-center gap-2.5 pb-4 mb-5 border-b border-[#EFE4D3]">
              <Sparkles className="text-[#C8A46B]" size={22} /> Ketentuan Booking Kebaya
            </h2>
            <ul className="space-y-3.5 text-sm text-[#4A3D35]">
              <li className="flex gap-2.5"><CheckCircle2 size={18} className="text-[#9A7B4F] shrink-0 mt-0.5" /> <span><strong>Wajib DP 50%</strong> untuk mengunci jadwal booking.</span></li>
              <li className="flex gap-2.5"><CheckCircle2 size={18} className="text-[#9A7B4F] shrink-0 mt-0.5" /> <span><strong>Wajib pelunasan</strong> pas di waktu fitting kebaya.</span></li>
              <li className="flex gap-2.5"><CheckCircle2 size={18} className="text-[#9A7B4F] shrink-0 mt-0.5" /> <span><strong>Uang jaminan Rp 100.000</strong> wajib ditinggalkan dan akan dikembalikan setelah pengembalian kebaya.</span></li>
              <li className="flex gap-2.5"><CheckCircle2 size={18} className="text-[#9A7B4F] shrink-0 mt-0.5" /> <span><strong>Max peminjaman 3 hari</strong> dari waktu pengambilan (pengembalian max jam <strong>12.00 siang</strong>). Over tanpa konfirmasi dikenakan charge <strong>Rp 50.000</strong>.</span></li>
              <li className="flex gap-2.5"><AlertTriangle size={18} className="text-amber-600 shrink-0 mt-0.5" /> <span>Terlambat 1 hari dalam pengembalian dikenakan <strong>denda Rp 100.000/hari</strong>.</span></li>
              <li className="flex gap-2.5"><CheckCircle2 size={18} className="text-[#9A7B4F] shrink-0 mt-0.5" /> <span>Wajib meninggalkan kartu identitas asli (<strong>SIM / KTP</strong>).</span></li>
              <li className="flex gap-2.5"><AlertTriangle size={18} className="text-red-500 shrink-0 mt-0.5" /> <span><strong>Cancel = DP hangus.</strong> Cancel H-14 wajib <strong>full payment</strong> dari harga kebaya.</span></li>
              <li className="flex gap-2.5"><ShieldAlert size={18} className="text-[#9A7B4F] shrink-0 mt-0.5" /> <span>Dipack dengan <strong>bag berlogo Fatma</strong>. Apabila bag hilang, client wajib mengganti sesuai harga bag kebaya (konsultasi dengan admin).</span></li>
            </ul>
          </section>

          {/* KETENTUAN HEELS */}
          <section className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E8DCC8] shadow-sm">
            <h2 className="text-2xl font-serif font-bold text-[#2C221E] flex items-center gap-2.5 pb-4 mb-5 border-b border-[#EFE4D3]">
              <Sparkles className="text-[#C8A46B]" size={22} /> Ketentuan Booking Heels
            </h2>
            <ul className="space-y-3.5 text-sm text-[#4A3D35]">
              <li className="flex gap-2.5"><CheckCircle2 size={18} className="text-[#9A7B4F] shrink-0 mt-0.5" /> <span><strong>Durasi sewa 3 hari</strong> dari pengambilan (pengembalian max jam <strong>12.00 siang</strong> di hari ke-3).</span></li>
              <li className="flex gap-2.5"><AlertTriangle size={18} className="text-amber-600 shrink-0 mt-0.5" /> <span>Pengembalian melewati batas waktu sewa dikenakan <strong>denda Rp 50.000/hari</strong>.</span></li>
              <li className="flex gap-2.5"><CheckCircle2 size={18} className="text-[#9A7B4F] shrink-0 mt-0.5" /> <span>Wajib menyertakan foto tanda pengenal (<strong>KTP / Kartu Pelajar</strong>) dan akun sosial media yang aktif.</span></li>
              <li className="flex gap-2.5"><CheckCircle2 size={18} className="text-[#9A7B4F] shrink-0 mt-0.5" /> <span>Booking baru tercatat setelah ada <strong>DP masuk atau full payment</strong>.</span></li>
              <li className="flex gap-2.5"><AlertTriangle size={18} className="text-red-500 shrink-0 mt-0.5" /> <span><strong>Heels dilarang dipakai ke area becek.</strong></span></li>
              <li className="flex gap-2.5"><CheckCircle2 size={18} className="text-[#9A7B4F] shrink-0 mt-0.5" /> <span>Sepatu diterima dalam keadaan bersih dan siap pakai; penyewa wajib menjaganya agar tetap nyaman bagi penyewa berikutnya.</span></li>
              <li className="flex gap-2.5"><ShieldAlert size={18} className="text-red-500 shrink-0 mt-0.5" /> <span>Jika terjadi kerusakan pada hak, kulit sepatu, atau aksesoris, penyewa dikenakan biaya perbaikan / denda ganti rugi sesuai kondisi kerusakan.</span></li>
              <li className="flex gap-2.5"><AlertTriangle size={18} className="text-red-500 shrink-0 mt-0.5" /> <span><strong>Cancel = DP hangus.</strong></span></li>
            </ul>
          </section>
        </div>

        <div className="text-center mt-10">
          <a
            href={`https://wa.me/${BUSINESS_INFO.waNumber}?text=Halo%20Admin%20Kebaya%20Fatma,%20saya%20sudah%20membaca%20ketentuan%20booking%20dan%20ingin%20konsultasi`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-[#2C221E] hover:bg-[#9A7B4F] text-white font-bold px-8 py-4 rounded-full shadow-lg transition"
          >
            <MessageCircle size={18} /> Saya Paham, Lanjut Chat Admin
          </a>
        </div>
      </div>
    </div>
  );
}