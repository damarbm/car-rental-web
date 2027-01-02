import { en } from "./en";
import { id, type Dictionary, type TranslationKey } from "./id";

/** Supported UI locales: `"id"` (default at `/`) and `"en"` (`/en/`). */
export type Locale = "id" | "en";
export type { Dictionary, TranslationKey };

const dictionaries: Record<Locale, Dictionary> = { id, en };

/**
 * Look up a static UI string for the given locale.
 * Keys are type-checked against `id.ts` so `en.ts` stays in sync at build time.
 *
 * @example
 * t("id", "home.title") // "Sewa Mobil Bandara Terpercaya"
 * t("en", "home.title") // "Reliable Airport Car Rental"
 */
export function t(locale: Locale, key: TranslationKey): string {
  // Two-level lookup: dictionaries[locale] selects the Dictionary (id/en), then [key] reads its string.
  return dictionaries[locale][key];
}
