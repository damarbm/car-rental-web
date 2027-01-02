import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Airport Pickup & Car Rental with Driver",
  description:
    "Reliable airport pickup and car rental with professional driver, transparent IDR pricing, and instant WhatsApp booking.",
};

export default function EnglishHomePage() {
  return (
    <main
      lang="en"
      className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center gap-6 px-6 py-16"
    >
      <div className="space-y-2">
        <p className="text-sm font-medium text-muted-foreground">
          Airport Pickup &amp; Car Rental with Driver
        </p>
        <h1 className="text-3xl font-semibold tracking-tight">
          Reliable Airport Car Rental
        </h1>
        <p className="max-w-xl text-muted-foreground">
          Clean fleet, punctual professional drivers, transparent IDR pricing,
          and fast WhatsApp booking.
        </p>
      </div>
      <nav aria-label="Main navigation" className="flex flex-wrap gap-4 text-sm font-medium">
        <Link href="/en/cars" className="text-primary underline-offset-4 hover:underline">
          Browse Cars
        </Link>
        <Link href="/" className="text-muted-foreground underline-offset-4 hover:underline">
          Bahasa Indonesia
        </Link>
      </nav>
    </main>
  );
}
