export type Locale = "uk" | "en" | (string & {});

export type LocalizedValue = Partial<Record<Locale, string | null | undefined>>;

const DEFAULT_LOCALE: Locale = "uk";
const FALLBACK_LOCALE: Locale = "en";

export function getLocalizedValue(
  value: LocalizedValue | string | null | undefined,
  locale: Locale = DEFAULT_LOCALE,
): string {
  if (!value) {
    return "";
  }

  if (typeof value === "string") {
    return value;
  }

  return (
    value[locale] ||
    value[DEFAULT_LOCALE] ||
    value[FALLBACK_LOCALE] ||
    Object.values(value).find((entry): entry is string => Boolean(entry)) ||
    ""
  );
}
