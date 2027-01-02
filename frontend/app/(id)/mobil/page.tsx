import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Katalog Mobil | Sewa Mobil Bandara",
  description:
    "Pilihan armada sewa mobil bandara dan dengan supir lengkap dengan harga transparan dalam IDR.",
};

export default function MobilPage() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center gap-6 px-6 py-16">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">Katalog Mobil</h1>
        <p className="text-muted-foreground">
          Daftar armada akan segera ditampilkan di sini.
        </p>
      </div>
      <nav aria-label="Navigasi" className="flex flex-wrap gap-4 text-sm font-medium">
        <Link href="/" className="text-primary underline-offset-4 hover:underline">
          Kembali ke Beranda
        </Link>
        <Link href="/en/cars" className="text-muted-foreground underline-offset-4 hover:underline">
          English
        </Link>
      </nav>
    </main>
  );
}
