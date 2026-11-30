import Link from "next/link";

const FEATURES = [
  {
    icon: "🎯",
    title: "Pencarian Cepat & Filter Mood",
    description:
      "Cari tempat secara instan tanpa terkendala perbedaan spasi, atau pilih rekomendasi otomatis berdasarkan suasana hati seperti santai, penat, seru-seruan, maupun belajar.",
  },
  {
    icon: "💰",
    title: "Transparansi Estimasi Budget",
    description:
      "Setiap tempat dilengkapi rincian kisaran harga tiket masuk, menu makanan/minuman, hingga biaya parkir agar kamu bisa menyesuaikan rencana dengan isi dompet.",
  },
  {
    icon: "🗺️",
    title: "Terhubung Langsung Google Maps",
    description:
      "Tidak perlu repot menyalin alamat secara manual. Cukup satu klik tombol peta di halaman detail untuk langsung membuka titik lokasi dan rute perjalanan.",
  },
  {
    icon: "🕒",
    title: "Info Operasional & Fasilitas Lengkap",
    description:
      "Dilengkapi status buka/tutup, jam operasional, jarak dari pusat kota, rating pengunjung, serta daftar fasilitas seperti Wi-Fi, stopkontak, dan area parkir.",
  },
];

const STEPS = [
  {
    step: "01",
    title: "Cari atau Pilih Mood",
    desc: "Ketik nama tempat di kolom pencarian Beranda atau pilih kategori yang sesuai dengan aktivitasmu hari ini.",
  },
  {
    step: "02",
    title: "Cek Detail & Kisaran Harga",
    desc: "Klik Lihat Detail untuk mengecek jam buka, fasilitas yang tersedia, serta rincian estimasi budget per orang.",
  },
  {
    step: "03",
    title: "Langsung Berangkat via Maps",
    desc: "Tekan tombol Buka di Google Maps pada halaman detail dan ikuti petunjuk arah menuju lokasi tujuanmu.",
  },
];

export default function AboutPage() {
  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* 1. HERO BANNER HALAMAN TENTANG */}
      <section className="bg-gradient-to-br from-teal-800 to-teal-950 text-white rounded-3xl p-8 sm:p-12 shadow-md">
        <span className="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-teal-700/80 text-teal-100 mb-4">
          📍 Tentang Platform
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight mb-4">
          Mengenal MauKemana?
        </h1>
        <p className="text-teal-100 text-base sm:text-lg leading-relaxed max-w-3xl">
          <strong>MauKemana?</strong> adalah platform panduan digital yang
          dirancang untuk membantu mahasiswa, warga lokal, maupun wisatawan
          menemukan destinasi nongkrong, ruang belajar, kuliner legendaris, dan
          wisata terbaik di Kota Malang secara cepat sesuai suasana hati dan
          budget.
        </p>

        {/* Statistik Ringkas */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-6 border-t border-teal-700/70">
          <div>
            <p className="text-2xl font-extrabold text-white">8+</p>
            <p className="text-xs text-teal-200 mt-0.5">Destinasi Terkurasi</p>
          </div>
          <div>
            <p className="text-2xl font-extrabold text-white">5</p>
            <p className="text-xs text-teal-200 mt-0.5">Kategori Pilihan</p>
          </div>
          <div>
            <p className="text-2xl font-extrabold text-white">100%</p>
            <p className="text-xs text-teal-200 mt-0.5">Info Kisaran Budget</p>
          </div>
          <div>
            <p className="text-2xl font-extrabold text-white">1-Klik</p>
            <p className="text-xs text-teal-200 mt-0.5">Akses Google Maps</p>
          </div>
        </div>
      </section>

      {/* 2. GRID FITUR & KEUNGGULAN UTAMA */}
      <section>
        <div className="mb-5">
          <h2 className="text-2xl font-extrabold text-gray-900">
            Kenapa Memilih MauKemana?
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            Dirancang agar pengalaman mencari tempat tujuan di Malang jadi
            lebih praktis dan informatif.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {FEATURES.map((item, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:border-teal-500 transition"
            >
              <div className="w-11 h-11 rounded-xl bg-teal-50 text-teal-800 flex items-center justify-center text-2xl mb-4">
                {item.icon}
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. CARA PENGGUNAAN (3 LANGKAH) */}
      <section className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="mb-6">
          <span className="text-xs font-bold uppercase tracking-wider text-teal-800">
            Panduan Singkat
          </span>
          <h2 className="text-2xl font-extrabold text-gray-900 mt-1">
            Cara Menggunakan MauKemana?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STEPS.map((item) => (
            <div
              key={item.step}
              className="p-5 rounded-2xl bg-gray-50 border border-gray-200"
            >
              <span className="inline-block text-xs font-extrabold px-2.5 py-1 rounded-lg bg-teal-700 text-white mb-3">
                Langkah {item.step}
              </span>
              <h3 className="text-base font-bold text-gray-900 mb-1.5">
                {item.title}
              </h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. BANNER AJAKAN (CTA) */}
      <section className="bg-teal-50 border-2 border-teal-600 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-teal-950 mb-1">
            Siap Menjelajahi Sudut Kota Malang?
          </h2>
          <p className="text-sm text-teal-900">
            Lihat daftar lengkap 8 tempat rekomendasi atau cari langsung
            berdasarkan mood-mu sekarang.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <Link
            href="/catalog"
            className="bg-teal-700 hover:bg-teal-800 text-white font-bold px-5 py-3 rounded-xl text-sm shadow-sm transition"
          >
            Lihat Rekomendasi →
          </Link>
          <Link
            href="/"
            className="bg-white hover:bg-teal-100 text-teal-900 font-bold px-5 py-3 rounded-xl text-sm border border-teal-300 transition"
          >
            Ke Beranda
          </Link>
        </div>
      </section>
    </main>
  );
}