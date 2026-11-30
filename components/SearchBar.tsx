"use client";

import { useState } from "react";

interface SearchBarProps {
  onSearchChange: (query: string) => void;
}

export default function SearchBar({ onSearchChange }: SearchBarProps) {
  const [searchTerm, setSearchTerm] = useState("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value;
    setSearchTerm(rawValue);

    // Penerapan Postel's Law: Normalisasi input (Trimming & Lowercase)
    const normalizedQuery = rawValue.trim().toLowerCase();
    onSearchChange(normalizedQuery);
  };

  return (
    <div className="w-full max-w-xl my-6">
      {/* Label Terikat untuk Pembaca Layar (Screen Readers) */}
      <label htmlFor="catalog-search" className="sr-only">
        Cari Nama Tempat atau Kategori Mood
      </label>

      <div className="relative flex items-center">
        <input
          id="catalog-search"
          type="text"
          value={searchTerm}
          onChange={handleInputChange}
          placeholder="Cari nama tempat atau kategori mood (misal: Kafe, Taman, Malang)..."
          aria-label="Cari nama tempat atau kategori mood"
          className="w-full px-4 py-3 pl-11 pr-24 text-sm bg-white border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent text-gray-900 placeholder-gray-500"
        />

        {/* Ikon Pencarian Visual */}
        <div className="absolute left-3.5 text-gray-500 pointer-events-none">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>

        {/* Tombol Bersihkan Input jika ada teks */}
        {searchTerm && (
          <button
            type="button"
            onClick={() => {
              setSearchTerm("");
              onSearchChange("");
            }}
            className="absolute right-3 text-xs font-medium text-gray-700 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 px-2.5 py-1 rounded-lg transition"
          >
            Bersihkan
          </button>
        )}
      </div>
    </div>
  );
}