"use client";

import { useState } from "react";

const FAQS = [
  {
    q: "Bagaimana cara mengusulkan tempat baru untuk masuk ke MauKemana??",
    a: "Kamu bisa langsung mengisi formulir Saran Tempat di samping dengan mencantumkan nama tempat, kategori, estimasi budget, dan lokasi singkatnya.",
  },
  {
    q: "Apakah informasi kisaran harga di setiap tempat selalu akurat?",
    a: "Kisaran harga disusun berdasarkan rata-rata harga tiket masuk, menu minuman/makanan, serta biaya parkir terkini bagi mahasiswa dan pengunjung umum.",
  },
  {
    q: "Bagaimana jika jam operasional tempat berubah sewaktu-waktu?",
    a: "Kamu dapat menekan tombol Buka di Google Maps pada halaman detail tempat untuk mengecek status buka/tutup real-time serta ulasan pengunjung terbaru.",
  },
];

export default function ContactPage() {
  const [senderName, setSenderName] = useState("");
  const [placeName, setPlaceName] = useState("");
  const [category, setCategory] = useState("Kafe • Santai");
  const [budgetInfo, setBudgetInfo] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !placeName.trim()) return;
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setSenderName("");
    setPlaceName("");
    setCategory("Kafe • Santai");
    setBudgetInfo("");
    setMessage("");
    setIsSubmitted(false);
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* 1. HERO BANNER HALAMAN KONTAK */}
      <section className="bg-gradient-to-br from-teal-800 to-teal-950 text-white rounded-3xl p-8 sm:p-12 shadow-md">
        <span className="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-teal-700/80 text-teal-100 mb-4">
          ✉️ Hubungi & Kolaborasi
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight mb-3">
          Punya Saran Tempat Keren di Malang?
        </h1>
        <p className="text-teal-100 text-base sm:text-lg leading-relaxed max-w-2xl">
          Bantu kami memperkaya daftar rekomendasi MauKemana? dengan mengirimkan
          usulan kafe favorit, spot nugas, atau kuliner hidden gem andalanmu.
        </p>
      </section>

      {/* 2. KONTEN UTAMA 2 KOLOM (INFO KONTAK + FORMULIR INTERAKTIF) */}
      <section className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* KOLOM KIRI: INFO KONTAK */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm space-y-5">
            <div>
              <h2 className="text-lg font-extrabold text-gray-900 mb-1">
                Informasi Kontak
              </h2>
              <p className="text-xs text-gray-600">
                Tim pengembang MauKemana? siap menerima masukan dan koreksi data
                tempat.
              </p>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-800 flex items-center justify-center text-lg shrink-0">
                📧
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                  Email Layanan
                </p>
                <p className="text-sm font-semibold text-gray-900">
                  halo@maukemana-malang.id
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-800 flex items-center justify-center text-lg shrink-0">
                📍
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                  Lokasi Tim Pengembang
                </p>
                <p className="text-sm font-semibold text-gray-900">
                  Kota Malang, Jawa Timur
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-800 flex items-center justify-center text-lg shrink-0">
                🕒
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                  Waktu Respons
                </p>
                <p className="text-sm font-semibold text-gray-900">
                  Senin – Sabtu, 08.00 – 17.00 WIB
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <p className="text-xs font-bold text-gray-700 mb-2">
                Media Sosial & Komunitas
              </p>
              <div className="flex flex-wrap gap-2 text-xs font-semibold">
                <span className="px-3 py-1.5 rounded-lg bg-gray-100 text-gray-800 border border-gray-200">
                  📸 @maukemana.mlg
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-gray-100 text-gray-800 border border-gray-200">
                  💬 Komunitas Eksplor Malang
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* KOLOM KANAN: FORMULIR SARAN TEMPAT */}
        <div className="lg:col-span-3 bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-sm">
          {isSubmitted ? (
            <div className="py-10 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center text-2xl mx-auto">
                ✓
              </div>
              <h2 className="text-2xl font-extrabold text-gray-900">
                Terima Kasih, {senderName}!
              </h2>
              <p className="text-sm text-gray-700 max-w-md mx-auto leading-relaxed">
                Saran tempat <strong>{placeName}</strong> ({category}) berhasil
                dikirim ke tim MauKemana? dan akan segera kami tinjau untuk
                ditambahkan ke daftar rekomendasi.
              </p>
              <button
                onClick={handleReset}
                className="inline-block bg-teal-700 hover:bg-teal-800 text-white font-bold px-5 py-2.5 rounded-xl text-sm transition cursor-pointer"
              >
                Kirim Saran Tempat Lainnya
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <h2 className="text-xl font-extrabold text-gray-900">
                  Formulir Saran Tempat & Masukan
                </h2>
                <p className="text-xs text-gray-600 mt-1">
                  Lengkapi data singkat di bawah ini untuk merekomendasikan
                  tempat baru.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-1.5">
                    Nama Kamu *
                  </label>
                  <input
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Contoh: Nadia Amira"
                    className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-1.5">
                    Nama Tempat yang Diusulkan *
                  </label>
                  <input
                    type="text"
                    required
                    value={placeName}
                    onChange={(e) => setPlaceName(e.target.value)}
                    placeholder="Contoh: Taman Kunang-Kunang"
                    className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-1.5">
                    Kategori Tempat
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white"
                  >
                    <option value="Kafe • Santai">Kafe • Santai</option>
                    <option value="Taman • Seru-seruan">
                      Taman • Seru-seruan
                    </option>
                    <option value="Wisata • Malam">Wisata • Malam</option>
                    <option value="Edukasi • Belajar">Edukasi • Belajar</option>
                    <option value="Kuliner • Legendaris">
                      Kuliner • Legendaris
                    </option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-1.5">
                    Perkiraan Budget / Harga
                  </label>
                  <input
                    type="text"
                    value={budgetInfo}
                    onChange={(e) => setBudgetInfo(e.target.value)}
                    placeholder="Contoh: Rp15.000 – Rp30.000"
                    className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-800 mb-1.5">
                  Alamat Singkat & Alasan Rekomendasi
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ceritakan lokasi singkatnya atau kenapa tempat ini recommended..."
                  className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-teal-700 hover:bg-teal-800 text-white font-bold py-3 px-6 rounded-xl shadow-sm transition cursor-pointer"
              >
                Kirim Saran Tempat →
              </button>
            </form>
          )}
        </div>
      </section>

      {/* 3. PERTANYAAN UMUM (FAQ) */}
      <section className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-sm">
        <h2 className="text-xl font-extrabold text-gray-900 mb-5">
          Pertanyaan yang Sering Diajukan (FAQ)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {FAQS.map((item, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-gray-50 border border-gray-200"
            >
              <h3 className="text-sm font-bold text-gray-900 mb-2">{item.q}</h3>
              <p className="text-xs text-gray-700 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}