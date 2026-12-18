import enCommon from "./dictionaries/en/common";
import idCommon from "./dictionaries/id/common";

export const dictionaries = {
  en: {
    common: enCommon,
  },
  id: {
    common: idCommon,
  },
} as const;

export type Locale = keyof typeof dictionaries;
export type Dictionary = (typeof dictionaries)[Locale];
