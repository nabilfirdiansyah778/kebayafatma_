import { Link } from 'react-router-dom';
import { Star, Quote, ArrowRight, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/products';

const ulasanData = [
  { id: 1, nama: "Aulia R.", acara: "Wisuda", rating: 5, teks: "Kebayanya beneran bersih, wangi, dan kekinian banget! Free resize-nya juga rapi, pas banget di badan. Harga ramah di kantong tapi look-nya mewah." },
  { id: 2, nama: "Dinda P.", acara: "Lamaran", rating: 5, teks: "Sekalian sewa heels Staccato Silver di sini, nyaman banget dipakainya dan masih mulus. Adminnya ramah banget pas bantu pilihin warna kebaya." },
  { id: 3, nama: "Nabila S.", acara: "Kondangan / Bridesmaid", rating: 5, teks: "Koleksi seri M dan Luxury-nya cantik-cantik semua! Packing-nya rapi pakai bag Fatma. Bakal langganan terus setiap ada acara." },
  { id: 4, nama: "Rara K.", acara: "Graduation", rating: 5, teks: "Suka banget sama Kebaya Butter Yellow-nya, warnanya bikin cerah di foto! Proses booking gampang dan jadwalnya jelas." },
];

export default function Testimoni() {
  return (
    <div className="w-full min-h-screen bg-[#FAF7F2] py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9A7B4F] mb-2">Apa Kata Mereka?</p>
          <h1 className="text-3xl sm:text-5xl font-serif text-[#2C221E] mb-3">Testimoni Klien</h1>
          <p className="text-sm sm:text-base text-[#6B5B50] max-w-lg mx-auto">
            Cerita manis dari para klien yang tampil menawan bersama koleksi {BUSINESS_INFO.brand}.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          {ulasanData.map((t) => (
            <div key={t.id} className="bg-white p-7 rounded-3xl border border-[#E8DCC8] relative shadow-sm hover:shadow-md transition">
              <Quote size={34} className="text-[#EFE4D3] absolute top-6 right-6" />
              <div className="flex gap-1 mb-3">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={15} className="text-[#C8A46B] fill-[#C8A46B]" />
                ))}
              </div>
              <p className="text-[#4A3D35] italic text-sm sm:text-base leading-relaxed mb-5 relative z-10">"{t.teks}"</p>
              <div className="border-t border-[#EFE4D3] pt-3.5 flex items-center justify-between">
                <h3 className="font-serif font-bold text-[#2C221E]">{t.nama}</h3>
                <span className="text-[11px] font-bold text-[#9A7B4F] bg-[#FAF7F2] border border-[#E8DCC8] px-3 py-1 rounded-full">
                  {t.acara}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <Link to="/koleksi" className="inline-flex justify-center items-center gap-2 bg-[#2C221E] hover:bg-[#9A7B4F] text-white font-bold py-4 px-8 rounded-full transition">
            Lihat Katalog <ArrowRight size={17} />
          </Link>
          <a href={`https://wa.me/${BUSINESS_INFO.waNumber}`} target="_blank" rel="noreferrer" className="inline-flex justify-center items-center gap-2 bg-white hover:bg-[#F5ECE0] text-[#2C221E] border border-[#DCC7A6] font-bold py-4 px-8 rounded-full transition">
            <MessageCircle size={17} className="text-[#9A7B4F]" /> Chat Admin
          </a>
        </div>
      </div>
    </div>
  );
}