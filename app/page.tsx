"use client";

import { useState, useEffect } from "react";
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

const BUDGET_OPTIONS = [
  { id: "all", label: "Semua Budget" },
  { id: "gratis", label: "🆓 Gratis (Rp0)" },
  { id: "10k", label: "💸 ≤ Rp10.000" },
  { id: "20k", label: "💰 ≤ Rp20.000" },
  { id: "35k", label: "💳 ≤ Rp35.000" },
];

function getPlaceBudgetInfo(place: Record<string, unknown>): {
  isFree: boolean;
  minPaidCost: number;
} {
  const rawText = JSON.stringify(place).toLowerCase();
  const isFree =
    rawText.includes("gratis") ||
    rawText.includes("rp0") ||
    rawText.includes("rp 0");

  const matches = rawText.match(/rp\s?([\d.]+)/g);
  let minPaidCost = 15000;
  if (matches && matches.length > 0) {
    const numbers = matches
      .map((m) => parseInt(m.replace(/[^\d]/g, ""), 10))
      .filter((n) => !isNaN(n) && n >= 1000);
    if (numbers.length > 0) {
      minPaidCost = Math.min(...numbers);
    }
  }

  return { isFree, minPaidCost };
}

function PlaceCardSkeleton() {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm animate-pulse">
      <div className="h-44 bg-gray-200 w-full" />
      <div className="p-4 space-y-3">
        <div className="flex justify-between items-center">
          <div className="h-4 bg-gray-200 rounded-full w-24" />
          <div className="h-4 bg-gray-200 rounded-full w-12" />
        </div>
        <div className="h-5 bg-gray-300 rounded w-3/4" />
        <div className="h-4 bg-gray-200 rounded w-1/2" />
        <div className="pt-2">
          <div className="h-9 bg-gray-200 rounded-xl w-full" />
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [selectedBudget, setSelectedBudget] = useState<string>("all");
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Simulasi Skeleton Loading saat halaman dibuka atau filter berubah
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, [searchQuery, selectedMood, selectedBudget]);

  const activeMoodObj = MOOD_OPTIONS.find((m) => m.id === selectedMood);
  const activeBudgetObj =
    BUDGET_OPTIONS.find((b) => b.id === selectedBudget) || BUDGET_OPTIONS[0];

  const normalizeText = (text: string) =>
    text.toLowerCase().replace(/\s+/g, "");

  const hasActiveFilter =
    Boolean(searchQuery.trim()) ||
    Boolean(activeMoodObj) ||
    selectedBudget !== "all";

  const filteredPlaces = placesData.filter((place) => {
    const q = searchQuery.toLowerCase().trim();
    const qNoSpace = normalizeText(searchQuery);
    const matchesSearch =
      !q ||
      place.name.toLowerCase().includes(q) ||
      normalizeText(place.name).includes(qNoSpace) ||
      place.category.toLowerCase().includes(q) ||
      place.address.toLowerCase().includes(q);

    const matchesMood =
      !activeMoodObj || activeMoodObj.matchCategories.includes(place.category);

    const { isFree, minPaidCost } = getPlaceBudgetInfo(
      place as unknown as Record<string, unknown>
    );

    let matchesBudget = true;
    if (selectedBudget === "gratis") {
      matchesBudget = isFree;
    } else if (selectedBudget === "10k") {
      matchesBudget = !isFree && minPaidCost <= 10000;
    } else if (selectedBudget === "20k") {
      matchesBudget = !isFree && minPaidCost <= 20000;
    } else if (selectedBudget === "35k") {
      matchesBudget = !isFree && minPaidCost <= 35000;
    }

    return matchesSearch && matchesMood && matchesBudget;
  });

  const displayedPlaces = hasActiveFilter
    ? filteredPlaces
    : placesData.slice(0, 4);

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* 1. HERO BANNER + SEARCH BAR + FILTER BUDGET */}
      <section className="bg-gradient-to-br from-teal-800 to-teal-950 text-white rounded-3xl p-8 sm:p-12 shadow-md">
        <div className="max-w-2xl">
          <span className="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-teal-700/80 text-teal-100 mb-4">
            📍 Panduan Eksplorasi Kota Malang
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight mb-3">
            Bingung Mau Ke Mana Hari Ini?
          </h1>
          <p className="text-teal-100 text-base sm:text-lg leading-relaxed mb-6">
            Cari langsung nama tempat, kafe, wisata, atau sesuaikan dengan
            budget di kantongmu sekarang.
          </p>
        </div>

        {/* KOTAK PENCARIAN UTAMA */}
        <div className="max-w-2xl relative mb-5">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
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

        {/* PILIHAN FILTER BUDGET TERPISAH (GRATIS VS BERBAYAR) */}
        <div className="mb-6">
          <p className="text-xs font-bold uppercase tracking-wider text-teal-200 mb-2.5">
            💵 Sesuaikan Dengan Budget-mu:
          </p>
          <div className="flex flex-wrap gap-2">
            {BUDGET_OPTIONS.map((budget) => {
              const isSelected = selectedBudget === budget.id;
              return (
                <button
                  key={budget.id}
                  onClick={() => setSelectedBudget(budget.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                    isSelected
                      ? "bg-amber-400 text-gray-950 shadow-sm"
                      : "bg-teal-900/80 text-teal-100 border border-teal-600/70 hover:bg-teal-700"
                  }`}
                >
                  {budget.label}
                </button>
              );
            })}
          </div>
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

      {/* 2. PILIH BERDASARKAN MOOD */}
      <section>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="text-xl font-extrabold text-gray-900">
              Atau Pilih Berdasarkan Mood-mu
            </h2>
            <p className="text-sm text-gray-600">
              Bisa dikombinasikan dengan pilihan budget di atas.
            </p>
          </div>
          {(selectedMood || selectedBudget !== "all" || searchQuery) && (
            <button
              onClick={() => {
                setSelectedMood(null);
                setSelectedBudget("all");
                setSearchQuery("");
              }}
              className="text-xs font-semibold text-teal-800 hover:underline cursor-pointer"
            >
              Reset Semua Filter ✕
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {MOOD_OPTIONS.map((mood) => {
            const isActive = selectedMood === mood.id;
            return (
              <button
                key={mood.id}
                onClick={() => setSelectedMood(isActive ? null : mood.id)}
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

      {/* 3. HASIL REKOMENDASI (DENGAN SKELETON LOADING) */}
      <section>
        <div className="flex flex-wrap items-end justify-between gap-2 mb-5">
          <div>
            <h2 className="text-xl font-extrabold text-gray-900">
              {isLoading
                ? "Memuat Rekomendasi Tempat..."
                : hasActiveFilter
                ? `Rekomendasi Sesuai Pilihanmu (${displayedPlaces.length} Tempat)`
                : "🔥 Tempat Populer di Malang"}
            </h2>
            <p className="text-sm text-gray-600">
              {selectedBudget === "gratis"
                ? "Menampilkan tempat wisata & ruang publik gratis tanpa tiket masuk"
                : selectedBudget !== "all"
                ? `Menampilkan tempat berbayar dengan kisaran ${activeBudgetObj.label.replace(/^[^\s]+\s/, "")}`
                : "Klik Lihat Detail untuk melihat rincian harga dan rute Google Maps"}
            </p>
          </div>
          <Link
            href="/catalog"
            className="text-sm font-bold text-teal-800 hover:text-teal-900"
          >
            Lihat Semua (8 Tempat) →
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, idx) => (
              <PlaceCardSkeleton key={idx} />
            ))}
          </div>
        ) : displayedPlaces.length > 0 ? (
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
            Belum ada tempat yang sesuai kombinasi filter tersebut. Coba pilih
            nominal budget lain atau klik <strong>Reset Semua Filter</strong>.
          </div>
        )}
      </section>
    </main>
  );
}