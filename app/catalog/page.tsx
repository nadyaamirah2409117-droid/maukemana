"use client";

import { useState } from "react";
import Link from "next/link";
import placesData from "@/data/books.json";
import PlaceCard from "@/components/PlaceCard";

const MOOD_OPTIONS = [
  {
    id: "santai",
    label: "😊 Lagi Santai",
    subtitle: "Kafe nyaman buat ngopi & ngobrol santai",
    matchCategories: ["Kafe • Santai"],
  },
  {
    id: "penat",
    label: "😫 Lagi Penat",
    subtitle: "Ruang terbuka hijau & udara segar buat healing",
    matchCategories: ["Taman • Seru-seruan"],
  },
  {
    id: "seru",
    label: "🎉 Lagi Seru-seruan",
    subtitle: "Wisata malam estetik & kuliner legendaris",
    matchCategories: ["Wisata • Malam", "Kuliner • Legendaris"],
  },
  {
    id: "belajar",
    label: "📖 Lagi Pengen Belajar",
    subtitle: "Tempat tenang & kondusif buat nugas atau baca buku",
    matchCategories: ["Edukasi • Belajar", "Kafe • Santai"],
  },
];

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMood, setSelectedMood] = useState<string | null>(null);

  const activeMoodObj = MOOD_OPTIONS.find((m) => m.id === selectedMood);

  // Fungsi bantu agar pencarian mengabaikan perbedaan spasi (misal: "kayu tangan" vs "kayutangan")
  const normalizeText = (text: string) =>
    text.toLowerCase().replace(/\s+/g, "");

  // Urutan prioritas tampilan di Beranda:
  // 1. Jika user mengetik di search bar -> tampilkan hasil pencarian (bisa pakai spasi maupun digabung)
  // 2. Jika user memilih mood -> tampilkan tempat sesuai mood
  // 3. Default -> tampilkan 4 tempat populer teratas
  const displayedPlaces = searchQuery.trim()
    ? placesData.filter((place) => {
        const q = searchQuery.toLowerCase();
        const qNoSpace = normalizeText(searchQuery);
        return (
          place.name.toLowerCase().includes(q) ||
          normalizeText(place.name).includes(qNoSpace) ||
          place.category.toLowerCase().includes(q) ||
          place.address.toLowerCase().includes(q)
        );
      })
    : activeMoodObj
    ? placesData.filter((place) =>
        activeMoodObj.matchCategories.includes(place.category)
      )
    : placesData.slice(0, 4);

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* 1. HERO BANNER + SEARCH BAR LANGSUNG */}
      <section className="bg-gradient-to-br from-teal-800 to-teal-950 text-white rounded-3xl p-8 sm:p-12 shadow-md">
        <div className="max-w-2xl">
          <span className="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-teal-700/80 text-teal-100 mb-4">
            📍 Panduan Eksplorasi Kota Malang
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight mb-3">
            Bingung Mau Ke Mana Hari Ini?
          </h1>
          <p className="text-teal-100 text-base sm:text-lg leading-relaxed mb-6">
            Cari langsung nama tempat, kafe, wisata, atau lokasi di Malang
            lengkap dengan estimasi budget dan rute Google Maps.
          </p>
        </div>

        {/* KOTAK PENCARIAN UTAMA DI BERANDA */}
        <div className="max-w-2xl relative mb-6">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (e.target.value.trim()) setSelectedMood(null);
            }}
            placeholder="Cari tempat... (contoh: Kayu Tangan, Nakoa, Bakso, Ijen)"
            className="w-full px-5 py-4 pl-12 pr-24 bg-white text-gray-900 placeholder-gray-500 rounded-2xl shadow-lg text-sm sm:text-base focus:outline-none focus:ring-4 focus:ring-teal-400/50"
          />
          <span className="absolute left-4 top-4 text-lg">🔍</span>
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-4 top-3.5 text-xs font-bold px-2.5 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 cursor-pointer"
            >
              Hapus ✕
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/catalog"
            className="inline-flex items-center gap-2 bg-teal-700 hover:bg-teal-600 text-white font-bold px-5 py-2.5 rounded-xl border border-teal-400/60 shadow-sm transition text-sm"
          >
            Lihat Semua Rekomendasi (8 Tempat) →
          </Link>
        </div>
      </section>

      {/* 2. PILIH BERDASARKAN MOOD (INTERAKTIF) */}
      <section>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="text-xl font-extrabold text-gray-900">
              Atau Pilih Berdasarkan Mood-mu
            </h2>
            <p className="text-sm text-gray-600">
              Klik salah satu mood di bawah untuk menyaring tempat yang paling
              pas.
            </p>
          </div>
          {selectedMood && (
            <button
              onClick={() => setSelectedMood(null)}
              className="text-xs font-semibold text-teal-800 hover:underline cursor-pointer"
            >
              Reset Pilihan Mood ✕
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {MOOD_OPTIONS.map((mood) => {
            const isActive = selectedMood === mood.id;
            return (
              <button
                key={mood.id}
                onClick={() => {
                  setSearchQuery("");
                  setSelectedMood(isActive ? null : mood.id);
                }}
                className={`p-4 rounded-2xl border text-left transition cursor-pointer ${
                  isActive
                    ? "bg-teal-700 text-white border-teal-700 shadow-md"
                    : "bg-white text-gray-900 border-gray-200 hover:border-teal-500 hover:bg-teal-50/50 shadow-sm"
                }`}
              >
                <p className="font-bold text-base mb-1">{mood.label}</p>
                <p
                  className={`text-xs leading-snug ${
                    isActive ? "text-teal-100" : "text-gray-600"
                  }`}
                >
                  {mood.subtitle}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. HASIL PENCARIAN / MOOD / TEMPAT POPULER */}
      <section>
        <div className="flex flex-wrap items-end justify-between gap-2 mb-5">
          <div>
            <h2 className="text-xl font-extrabold text-gray-900">
              {searchQuery.trim()
                ? `Hasil Pencarian untuk "${searchQuery}" (${displayedPlaces.length})`
                : activeMoodObj
                ? `Rekomendasi Untukmu (${activeMoodObj.label})`
                : "🔥 Tempat Populer di Malang"}
            </h2>
            <p className="text-sm text-gray-600">
              {searchQuery.trim()
                ? "Klik Lihat Detail untuk melihat estimasi budget dan rute Google Maps"
                : activeMoodObj
                ? activeMoodObj.subtitle
                : "Beberapa tempat favorit mahasiswa dan wisatawan dengan rating tertinggi"}
            </p>
          </div>
          <Link
            href="/catalog"
            className="text-sm font-bold text-teal-800 hover:text-teal-900"
          >
            Lihat Semua (8 Tempat) →
          </Link>
        </div>

        {displayedPlaces.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {displayedPlaces.map((place) => (
              <PlaceCard
                key={place.id}
                id={place.id}
                name={place.name}
                category={place.category}
                distance={place.distance}
                rating={place.rating}
                isOpen={place.isOpen}
                image={place.image}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white border border-gray-300 rounded-2xl text-gray-700">
            Tempat &quot;{searchQuery}&quot; tidak ditemukan. Coba kata kunci
            lain seperti <strong>Kopi</strong>, <strong>Taman</strong>, atau{" "}
            <strong>Malang</strong>.
          </div>
        )}
      </section>
    </main>
  );
}