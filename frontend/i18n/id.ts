export const id = {
  "site.title": "Sewa Mobil Bandara & Dengan Supir",
  "site.description":
    "Layanan sewa mobil bandara dan antar jemput dengan supir profesional, harga transparan dalam IDR, dan pemesanan cepat via WhatsApp.",
  "nav.home": "Beranda",
  "nav.cars": "Katalog Mobil",
  "lang.switch": "English",
  "home.eyebrow": "Antar Jemput Bandara & Sewa Mobil Dengan Supir",
  "home.title": "Sewa Mobil Bandara Terpercaya",
  "home.subtitle":
    "Armada bersih, supir profesional tepat waktu, harga transparan dalam IDR, dan pemesanan cepat via WhatsApp.",
  "home.ctaCatalog": "Lihat Katalog Mobil",
  "catalog.title": "Katalog Mobil",
  "catalog.subtitle":
    "Pilihan armada sementara (data dummy) untuk antar jemput bandara & dengan supir.",
  "catalog.backHome": "Kembali ke Beranda",
  "car.seats": "Kursi",
  "car.packagesTitle": "Paket Harga",
  "car.backCatalog": "Kembali ke Katalog Mobil",
  "car.notFound": "Mobil Tidak Ditemukan",
  "car.bookWhatsApp": "Pesan via WhatsApp",
  "transmission.automatic": "Otomatis",
  "transmission.manual": "Manual",
} as const;

export type TranslationKey = keyof typeof id;
export type Dictionary = Record<TranslationKey, string>;
