import type { Metadata } from "next";
import Link from "next/link";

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
          Available vehicles will appear here soon.
        </p>
      </div>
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
