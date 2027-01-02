import type { Metadata } from "next";
import Link from "next/link";
import { t } from "@/i18n";
import { MOCK_CARS } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: `${t("id", "catalog.title")} | ${t("id", "site.title")}`,
  description: t("id", "catalog.subtitle"),
};

export default function MobilPage() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center gap-6 px-6 py-16">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">
          {t("id", "catalog.title")}
        </h1>
        <p className="text-muted-foreground">{t("id", "catalog.subtitle")}</p>
      </div>
      <ul className="grid gap-3 sm:grid-cols-2">
        {MOCK_CARS.map((car) => (
          <li key={car.slug}>
            <Link
              href={`/mobil/${car.slug}`}
              className="block rounded-lg border border-border p-4 transition-colors hover:bg-muted/50"
            >
              <p className="font-medium">{car.name}</p>
              <p className="text-sm text-muted-foreground">
                {car.seats} {t("id", "car.seats")} ·{" "}
                {t("id", `transmission.${car.transmission}`)}
              </p>
            </Link>
          </li>
        ))}
      </ul>
      <nav aria-label="Navigasi" className="flex flex-wrap gap-4 text-sm font-medium">
        <Link href="/" className="text-primary underline-offset-4 hover:underline">
          {t("id", "catalog.backHome")}
        </Link>
        <Link href="/en/cars" className="text-muted-foreground underline-offset-4 hover:underline">
          {t("id", "lang.switch")}
        </Link>
      </nav>
    </main>
  );
}
