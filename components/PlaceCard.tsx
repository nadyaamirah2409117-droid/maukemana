import Link from "next/link";
import Button from "./Button";

interface PlaceCardProps {
  id: number;
  name: string;
  category: string;
  distance: string;
  rating: number;
  isOpen: boolean;
  image?: string;
}

export default function PlaceCard({
  id,
  name,
  category,
  distance,
  rating,
  isOpen,
  image,
}: PlaceCardProps) {
  return (
    <div className="border border-gray-300 bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between">
      <div>
        {image ? (
          <img
            src={image}
            alt={`Foto ${name}`}
            className="w-full h-40 object-cover rounded-lg mb-4"
          />
        ) : (
          <div className="w-full h-40 bg-gray-100 rounded-lg mb-4 flex items-center justify-center text-gray-500 text-sm">
            Foto {name}
          </div>
        )}

        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold px-2.5 py-1 rounded bg-teal-50 text-teal-800">
            {category}
          </span>
          <span
            className={`text-xs font-bold px-2.5 py-1 rounded-full ${
              isOpen
                ? "bg-emerald-100 text-emerald-800"
                : "bg-red-800 text-white"
            }`}
          >
            {isOpen ? "Buka" : "Tutup"}
          </span>
        </div>

        <h2 className="text-lg font-bold text-gray-900 mb-2">{name}</h2>

        <div className="flex items-center gap-4 text-sm text-gray-700 mb-4">
          <span>📍 {distance}</span>
          <span>⭐ {rating}</span>
        </div>
      </div>

      {/* Tombol Link menuju halaman detail /catalog/[id] */}
      <Link href={`/catalog/${id}`} className="block w-full">
        <Button label="Lihat Detail →" variant="primary" />
      </Link>
    </div>
  );
}