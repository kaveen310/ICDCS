import { en, type Dictionary } from "./en";
import { si } from "./si";
import { ta } from "./ta";

export type { Dictionary };
export type Locale = "en" | "si" | "ta";

export const dictionaries: Record<Locale, Dictionary> = {
  en,
  si,
  ta,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] || en;
}
