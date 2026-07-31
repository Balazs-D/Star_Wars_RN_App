import { getLocales } from "expo-localization";
import { createInstance } from "i18next";
import { initReactI18next } from "react-i18next";
import { de } from "./resources/de";
import { en } from "./resources/en";

export const resources = {
  en: {
    translation: en,
  },
  de: {
    translation: de,
  },
} as const;

const languageCode = getLocales()[0]?.languageCode;
const supportedLanguage = languageCode === "de" ? "de" : "en";

const i18n = createInstance();

if (!i18n.isInitialized) {
  void i18n.use(initReactI18next).init({
    resources,
    lng: supportedLanguage,
    fallbackLng: "en",
    defaultNS: "translation",
    interpolation: {
      escapeValue: false,
    },
    returnNull: false,
  });
}

export default i18n;
