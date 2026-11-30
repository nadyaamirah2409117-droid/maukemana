export default function BookSkeleton() {
  return (
    <div className="border border-gray-200 rounded-xl p-5 bg-white shadow-sm animate-pulse flex flex-col justify-between">
      <div>
        {/* Placeholder Foto Tempat */}
        <div className="w-full h-40 bg-gray-200 rounded-lg mb-4"></div>

        {/* Placeholder Badge Kategori & Status Buka */}
        <div className="flex items-center justify-between mb-3">
          <div className="h-5 bg-gray-200 rounded w-1/2"></div>
          <div className="h-5 bg-gray-200 rounded-full w-14"></div>
        </div>

        {/* Placeholder Nama Tempat */}
        <div className="h-6 bg-gray-200 rounded w-3/4 mb-3"></div>

        {/* Placeholder Jarak & Rating */}
        <div className="flex items-center gap-3 mb-4">
          <div className="h-4 bg-gray-200 rounded w-16"></div>
          <div className="h-4 bg-gray-200 rounded w-12"></div>
        </div>
      </div>

      {/* Placeholder Tombol Detail */}
      <div className="h-10 bg-gray-200 rounded-lg w-full mt-2"></div>
    </div>
  );
}