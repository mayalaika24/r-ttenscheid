import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./messages/en.json";
import de from "./messages/de.json";

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: en,
    },
    de: {
      translation: de,
    },
  },
  lng: "de",
  fallbackLng: "de",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
