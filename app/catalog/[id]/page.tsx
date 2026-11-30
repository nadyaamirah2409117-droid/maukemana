"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import placesData from "@/data/books.json";

export default function PlaceDetailPage() {
  const params = useParams();
  const placeId = Number(params.id);

  const place = placesData.find((item) => item.id === placeId);

  if (!place) {
    return (
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-3">
          Tempat tidak ditemukan
        </h1>
        <Link
          href="/catalog"
          className="inline-block bg-teal-700 hover:bg-teal-800 text-white font-semibold px-5 py-2.5 rounded-lg transition"
        >
          ← Kembali ke Rekomendasi
        </Link>
      </main>
    );
  }

  // Otomatis membuat URL pencarian Google Maps berdasarkan nama tempat & alamat
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${place.name} ${place.address}`
  )}`;

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        href="/catalog"
        className="inline-flex items-center text-sm font-semibold text-teal-800 hover:text-teal-900 mb-6"
      >
        ← Kembali ke Daftar Rekomendasi
      </Link>

      <div className="bg-white border border-gray-300 rounded-2xl overflow-hidden shadow-sm">
        <img
          src={place.image}
          alt={`Foto ${place.name}`}
          className="w-full h-72 sm:h-96 object-cover"
        />

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <span className="text-xs font-semibold px-3 py-1 rounded bg-teal-50 text-teal-800">
              {place.category}
            </span>
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-gray-800">
                ⭐ {place.rating} / 5.0
              </span>
              <span
                className={`text-xs font-bold px-3 py-1 rounded-full ${
                  place.isOpen
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-red-800 text-white"
                }`}
              >
                {place.isOpen ? "Buka Sekarang" : "Sedang Tutup"}
              </span>
            </div>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-4">
            {place.name}
          </h1>

          {/* KOTAK HIGHLIGHT KISARAN HARGA */}
          <div className="p-5 mb-6 rounded-xl bg-teal-50 border-2 border-teal-600">
            <p className="text-xs font-bold uppercase tracking-wider text-teal-800 mb-1">
              💰 Kisaran Harga / Budget
            </p>
            <p className="text-2xl font-extrabold text-teal-950 mb-1">
              {place.priceRange}
            </p>
            <p className="text-sm text-teal-900">{place.priceNote}</p>
          </div>

          <p className="text-gray-700 leading-relaxed mb-6">
            {place.description}
          </p>

          {/* INFO LOKASI, JAM & TOMBOL GOOGLE MAPS LANGSUNG */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 bg-gray-50 border border-gray-200 rounded-xl mb-6 text-sm">
            <div>
              <p className="font-bold text-gray-900 mb-1">📍 Alamat</p>
              <p className="text-gray-700 mb-3">{place.address}</p>
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold px-3.5 py-2 rounded-lg shadow-sm transition"
              >
                🗺️ Buka di Google Maps ↗
              </a>
            </div>
            <div>
              <p className="font-bold text-gray-900 mb-1">🕒 Jam Operasional</p>
              <p className="text-gray-700">{place.openHours}</p>
            </div>
            <div>
              <p className="font-bold text-gray-900 mb-1">🧭 Jarak</p>
              <p className="text-gray-700">{place.distance} dari pusat kota</p>
            </div>
          </div>

          <div>
            <h2 className="text-base font-bold text-gray-900 mb-3">
              Fasilitas Tersedia
            </h2>
            <div className="flex flex-wrap gap-2">
              {place.facilities.map((facility, idx) => (
                <span
                  key={idx}
                  className="text-xs font-medium px-3 py-1.5 rounded-full bg-gray-100 text-gray-800 border border-gray-300"
                >
                  ✓ {facility}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}