import Link from "next/link";
import { t } from "@/i18n";

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center gap-6 px-6 py-16">
      <div className="space-y-2">
        <p className="text-sm font-medium text-muted-foreground">
          {t("id", "home.eyebrow")}
        </p>
        <h1 className="text-3xl font-semibold tracking-tight">
          {t("id", "home.title")}
        </h1>
        <p className="max-w-xl text-muted-foreground">
          {t("id", "home.subtitle")}
        </p>
      </div>
      <nav aria-label="Navigasi utama" className="flex flex-wrap gap-4 text-sm font-medium">
        <Link href="/mobil" className="text-primary underline-offset-4 hover:underline">
          {t("id", "home.ctaCatalog")}
        </Link>
        <Link href="/en" className="text-muted-foreground underline-offset-4 hover:underline">
          {t("id", "lang.switch")}
        </Link>
      </nav>
    </main>
  );
}
