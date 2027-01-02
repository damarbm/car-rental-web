import type { Metadata } from "next";
import Link from "next/link";
import { t } from "@/i18n";

export const metadata: Metadata = {
  title: t("en", "site.title"),
  description: t("en", "site.description"),
};

export default function EnglishHomePage() {
  return (
    <main
      lang="en"
      className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center gap-6 px-6 py-16"
    >
      <div className="space-y-2">
        <p className="text-sm font-medium text-muted-foreground">
          {t("en", "home.eyebrow")}
        </p>
        <h1 className="text-3xl font-semibold tracking-tight">
          {t("en", "home.title")}
        </h1>
        <p className="max-w-xl text-muted-foreground">
          {t("en", "home.subtitle")}
        </p>
      </div>
      <nav aria-label="Main navigation" className="flex flex-wrap gap-4 text-sm font-medium">
        <Link href="/en/cars" className="text-primary underline-offset-4 hover:underline">
          {t("en", "home.ctaCatalog")}
        </Link>
        <Link href="/" className="text-muted-foreground underline-offset-4 hover:underline">
          {t("en", "lang.switch")}
        </Link>
      </nav>
    </main>
  );
}
