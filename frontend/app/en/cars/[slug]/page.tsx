import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { t } from "@/i18n";
import { getMockCarBySlug, MOCK_CARS } from "@/lib/mock-data";

export function generateStaticParams() {
  return MOCK_CARS.map((car) => ({ slug: car.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const car = getMockCarBySlug(slug);
  if (!car) return { title: t("en", "car.notFound") };

  return {
    title: `Rent ${car.name} with Driver | ${t("en", "site.title")}`,
    description: car.description,
  };
}

export default async function EnglishCarDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const car = getMockCarBySlug(slug);
  if (!car) notFound();

  return (
    <main
      lang="en"
      className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center gap-6 px-6 py-16"
    >
      <div className="space-y-2">
        <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
          {car.category} · {car.seats} {t("en", "car.seats")} ·{" "}
          {t("en", `transmission.${car.transmission}`)}
        </p>
        <h1 className="text-3xl font-semibold tracking-tight">{car.name}</h1>
        <p className="max-w-2xl text-muted-foreground">{car.description}</p>
      </div>

      <section aria-label={t("en", "car.packagesTitle")} className="space-y-3">
        <h2 className="text-lg font-medium">{t("en", "car.packagesTitle")}</h2>
        <ul className="divide-y divide-border rounded-lg border border-border">
          {car.pricingPackages.map((pkg) => (
            <li
              key={pkg.label}
              className="flex flex-col justify-between gap-1 p-4 sm:flex-row sm:items-center"
            >
              <div>
                <p className="font-medium">{pkg.label}</p>
                {pkg.notes ? (
                  <p className="text-sm text-muted-foreground">{pkg.notes}</p>
                ) : null}
              </div>
              <p className="font-semibold">
                Rp {pkg.priceIdr.toLocaleString("id-ID")}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <nav aria-label="Navigation" className="flex flex-wrap gap-4 text-sm font-medium">
        <Link href="/en/cars" className="text-primary underline-offset-4 hover:underline">
          {t("en", "car.backCatalog")}
        </Link>
        <Link
          href={`/mobil/${car.slug}`}
          className="text-muted-foreground underline-offset-4 hover:underline"
        >
          {t("en", "lang.switch")}
        </Link>
      </nav>
    </main>
  );
}
