import Header from "@/components/Header";
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="bg-gray-50 text-gray-900 min-h-screen flex flex-col">
        {/* Navigasi Persisten Global */}
        <Header />

        {/* Konten Halaman Dinamis */}
        <div className="flex-1">{children}</div>

        {/* Footer Global */}
        <footer className="bg-teal-900 text-teal-100 text-center py-6 text-sm mt-12">
          © 2026 MauKemana? — Panduan Rekomendasi Tempat Malang.
        </footer>
      </body>
    </html>
  );
}