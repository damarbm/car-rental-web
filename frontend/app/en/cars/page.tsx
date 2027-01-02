import type { Metadata } from "next";
import Link from "next/link";
import { MOCK_CARS } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "Car Catalog | Airport Pickup & Car Rental",
  description:
    "Browse our airport pickup and with-driver rental fleet with transparent IDR pricing.",
};

export default function EnglishCarsPage() {
  return (
    <main
      lang="en"
      className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center gap-6 px-6 py-16"
    >
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">Car Catalog</h1>
        <p className="text-muted-foreground">
          Temporary dummy fleet for airport pickup &amp; with-driver car rental.
        </p>
      </div>
      <ul className="grid gap-3 sm:grid-cols-2">
        {MOCK_CARS.map((car) => (
          <li key={car.slug}>
            <Link
              href={`/en/cars/${car.slug}`}
              className="block rounded-lg border border-border p-4 transition-colors hover:bg-muted/50"
            >
              <p className="font-medium">{car.name}</p>
              <p className="text-sm text-muted-foreground">
                {car.seats} seats · {car.transmission}
              </p>
            </Link>
          </li>
        ))}
      </ul>
      <nav aria-label="Navigation" className="flex flex-wrap gap-4 text-sm font-medium">
        <Link href="/en" className="text-primary underline-offset-4 hover:underline">
          Back to Home
        </Link>
        <Link href="/mobil" className="text-muted-foreground underline-offset-4 hover:underline">
          Bahasa Indonesia
        </Link>
      </nav>
    </main>
  );
}
