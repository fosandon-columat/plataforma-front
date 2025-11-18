import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

// ES
import esCommon from "./locales/es/common.json";
import esLockerList from "./locales/es/locker-list.json";
import esReservationList from "./locales/es/reservation-list.json";
import esUserList from "./locales/es/user-list.json";
import esLockerRender from "./locales/es/locker-render.json";

// EN
import enCommon from "./locales/en/common.json";
import enLockerList from "./locales/en/locker-list.json";
import enReservationList from "./locales/en/reservation-list.json";
import enUserList from "./locales/en/user-list.json";
import enLockerRender from "./locales/en/locker-render.json";

// IT
import itCommon from "./locales/it/common.json";
import itLockerList from "./locales/it/locker-list.json";
import itReservationList from "./locales/it/reservation-list.json";
import itUserList from "./locales/it/user-list.json";
import itLockerRender from "./locales/it/locker-render.json";

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: "es",
    supportedLngs: ["es", "en", "it"],
    debug: false,
    detection: { order: ["localStorage", "navigator"], caches: ["localStorage"] },
    interpolation: { escapeValue: false },
    ns: ["common", "locker-list", "reservation-list", "user-list, locker-render"],
    defaultNS: "common",
    resources: {
      es: {
        common: esCommon,
        "locker-list": esLockerList,
        "reservation-list": esReservationList,
        "user-list": esUserList,
        "locker-render": esLockerRender,
      },
      en: {
        common: enCommon,
        "locker-list": enLockerList,
        "reservation-list": enReservationList,
        "user-list": enUserList,
        "locker-render": enLockerRender,
      },
      it: {
        common: itCommon,
        "locker-list": itLockerList,
        "reservation-list": itReservationList,
        "user-list": itUserList,
        "locker-render": itLockerRender,
      },
    },
  });

export default i18n;
