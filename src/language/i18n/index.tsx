import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import vi from "../locates/vi.json";
import en from "../locates/en.json";

i18n.use(initReactI18next).init({
  resources: {
    vi: { translation: vi },
    en: { translation: en },
  },
  lng: "vi", // ngôn ngữ mặc định
  fallbackLng: "vi",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
