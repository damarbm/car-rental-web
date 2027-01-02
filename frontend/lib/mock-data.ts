export type CarCategory = "mpv" | "suv" | "city" | "minibus" | "luxury";
export type Transmission = "manual" | "automatic";

export interface PricingPackage {
  label: string;
  priceIdr: number;
  notes?: string;
}

export interface Car {
  name: string;
  slug: string;
  category: CarCategory;
  transmission: Transmission;
  seats: number;
  images: string[];
  featured: boolean;
  available: boolean;
  description: string;
  pricingPackages: PricingPackage[];
}

export const MOCK_CARS: Car[] = [
  {
    name: "Toyota Avanza",
    slug: "toyota-avanza",
    category: "mpv",
    transmission: "automatic",
    seats: 7,
    images: ["/images/avanza.webp"],
    featured: true,
    available: true,
    description:
      "MPV keluarga paling populer untuk antar jemput bandara dan perjalanan dalam kota. Kabin lega, AC dingin, dan bagasi cukup untuk koper keluarga.",
    pricingPackages: [
      {
        label: "Antar Jemput Bandara",
        priceIdr: 250000,
        notes: "Termasuk supir, belum termasuk tol & parkir bandara",
      },
      {
        label: "12 Jam + Supir",
        priceIdr: 550000,
        notes: "Belum termasuk BBM, tol & parkir",
      },
      {
        label: "All-In 12 Jam (BBM + Supir)",
        priceIdr: 750000,
        notes: "Area dalam kota, belum termasuk tol & parkir",
      },
    ],
  },
  {
    name: "Toyota Innova Zenix",
    slug: "toyota-innova-zenix",
    category: "mpv",
    transmission: "automatic",
    seats: 7,
    images: ["/images/innova-zenix.webp"],
    featured: true,
    available: true,
    description:
      "Kenyamanan premium untuk perjalanan bisnis maupun liburan keluarga dari bandara. Suspensi empuk dengan ruang kaki luas.",
    pricingPackages: [
      {
        label: "Antar Jemput Bandara",
        priceIdr: 350000,
        notes: "Termasuk supir, belum termasuk tol & parkir bandara",
      },
      {
        label: "12 Jam + Supir",
        priceIdr: 850000,
        notes: "Belum termasuk BBM, tol & parkir",
      },
      {
        label: "All-In 12 Jam (BBM + Supir)",
        priceIdr: 1100000,
        notes: "Area dalam kota, belum termasuk tol & parkir",
      },
    ],
  },
  {
    name: "Honda Brio",
    slug: "honda-brio",
    category: "city",
    transmission: "automatic",
    seats: 5,
    images: ["/images/brio.webp"],
    featured: false,
    available: true,
    description:
      "City car lincah dan hemat BBM untuk 1–3 penumpang dengan koper kabin. Cocok untuk mobilitas cepat di area perkotaan.",
    pricingPackages: [
      {
        label: "Antar Jemput Bandara",
        priceIdr: 200000,
        notes: "Termasuk supir, belum termasuk tol & parkir bandara",
      },
      {
        label: "12 Jam + Supir",
        priceIdr: 450000,
        notes: "Belum termasuk BBM, tol & parkir",
      },
    ],
  },
  {
    name: "Toyota HiAce Commuter",
    slug: "toyota-hiace-commuter",
    category: "minibus",
    transmission: "manual",
    seats: 14,
    images: ["/images/hiace.webp"],
    featured: true,
    available: true,
    description:
      "Minibus nyaman berkapasitas hingga 14 penumpang untuk rombongan kantor, keluarga besar, dan wisata dari bandara.",
    pricingPackages: [
      {
        label: "Antar Jemput Bandara",
        priceIdr: 650000,
        notes: "Termasuk supir & BBM, belum termasuk tol & parkir",
      },
      {
        label: "Full Day 12 Jam (All-In)",
        priceIdr: 1450000,
        notes: "Termasuk supir & BBM dalam kota",
      },
    ],
  },
  {
    name: "Toyota Alphard",
    slug: "toyota-alphard",
    category: "luxury",
    transmission: "automatic",
    seats: 6,
    images: ["/images/alphard.webp"],
    featured: false,
    available: true,
    description:
      "MPV eksekutif dengan captain seat mewah untuk penjemputan tamu VIP, perjalanan dinas, dan acara khusus.",
    pricingPackages: [
      {
        label: "Antar Jemput Bandara VIP",
        priceIdr: 1200000,
        notes: "Termasuk supir, BBM, tol & parkir bandara",
      },
      {
        label: "12 Jam + Supir (All-In)",
        priceIdr: 2500000,
        notes: "Termasuk supir & BBM area dalam kota",
      },
    ],
  },
];

export function getMockCarBySlug(slug: string): Car | undefined {
  return MOCK_CARS.find((car) => car.slug === slug);
}
