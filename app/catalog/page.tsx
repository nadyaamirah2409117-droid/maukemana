"use client";

import { useState, useEffect } from "react";
import placesData from "@/data/books.json";
import PlaceCard from "@/components/PlaceCard";

const CATEGORIES = [
  "Semua",
  "Kafe • Santai",
  "Taman • Seru-seruan",
  "Wisata • Malam",
  "Edukasi • Belajar",
  "Kuliner • Legendaris",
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

export default function CatalogPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [selectedBudget, setSelectedBudget] = useState("all");
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Simulasi Skeleton Loading saat halaman dibuka atau filter berubah
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, [searchQuery, selectedCategory, selectedBudget]);

  const normalizeText = (text: string) =>
    text.toLowerCase().replace(/\s+/g, "");

  const filteredPlaces = placesData.filter((place) => {
    const matchesCategory =
      selectedCategory === "Semua" || place.category === selectedCategory;

    const q = searchQuery.toLowerCase().trim();
    const qNoSpace = normalizeText(searchQuery);
    const matchesSearch =
      !q ||
      place.name.toLowerCase().includes(q) ||
      normalizeText(place.name).includes(qNoSpace) ||
      place.category.toLowerCase().includes(q) ||
      place.address.toLowerCase().includes(q);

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

    return matchesCategory && matchesSearch && matchesBudget;
  });

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* HEADER RINGKAS */}
      <div>
        <h1 className="text-3xl font-extrabold text-gray-900">
          Daftar Rekomendasi Tempat di Malang
        </h1>
        <p className="text-sm text-gray-600 mt-1">
          Saring destinasi berdasarkan nama tempat, kategori aktivitas, maupun
          budget yang kamu miliki.
        </p>
      </div>

      {/* SEARCH BAR + FILTER BUDGET + FILTER KATEGORI */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4 sm:p-5 shadow-sm space-y-4">
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nama tempat, kategori, atau jalan di Malang..."
            className="w-full px-4 py-3 pl-11 pr-20 bg-gray-50 border border-gray-300 rounded-xl text-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white"
          />
          <span className="absolute left-3.5 top-3 text-base">🔍</span>
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-2.5 text-xs font-bold px-2.5 py-1 rounded-lg bg-gray-200 hover:bg-gray-300 text-gray-800 cursor-pointer"
            >
              Hapus ✕
            </button>
          )}
        </div>

        {/* FILTER BUDGET */}
        <div>
          <p className="text-xs font-bold text-gray-700 mb-2">
            Filter Budget (Gratis & Berbayar):
          </p>
          <div className="flex flex-wrap gap-2">
            {BUDGET_OPTIONS.map((budget) => {
              const isActive = selectedBudget === budget.id;
              return (
                <button
                  key={budget.id}
                  onClick={() => setSelectedBudget(budget.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                    isActive
                      ? "bg-amber-400 text-gray-950 shadow-sm"
                      : "bg-gray-100 text-gray-700 hover:bg-amber-50 border border-gray-200"
                  }`}
                >
                  {budget.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* FILTER KATEGORI */}
        <div>
          <p className="text-xs font-bold text-gray-700 mb-2">
            Filter Kategori:
          </p>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                    isActive
                      ? "bg-teal-700 text-white shadow-sm"
                      : "bg-gray-100 text-gray-700 hover:bg-teal-50 hover:text-teal-800 border border-gray-200"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* INFO JUMLAH HASIL */}
      <div className="flex items-center justify-between text-sm text-gray-600">
        <p>
          {isLoading ? (
            "Memuat data tempat..."
          ) : (
            <>
              Menampilkan{" "}
              <strong className="text-gray-900">{filteredPlaces.length}</strong>{" "}
              dari {placesData.length} tempat
            </>
          )}
        </p>
        {(searchQuery ||
          selectedCategory !== "Semua" ||
          selectedBudget !== "all") && (
          <button
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("Semua");
              setSelectedBudget("all");
            }}
            className="text-xs font-bold text-teal-800 hover:underline cursor-pointer"
          >
            Reset Semua Filter ✕
          </button>
        )}
      </div>

      {/* DAFTAR KARTU TEMPAT (DENGAN SKELETON LOADING) */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, idx) => (
            <PlaceCardSkeleton key={idx} />
          ))}
        </div>
      ) : filteredPlaces.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {filteredPlaces.map((place) => (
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
        <div className="text-center py-14 bg-white border border-gray-200 rounded-2xl text-gray-700">
          Tidak ada tempat yang sesuai dengan filter budget/kategori tersebut.
        </div>
      )}
    </main>
  );
}