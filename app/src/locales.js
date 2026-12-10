export const locales = {
  ko: { nativeName: "한국어", englishName: "Korean", intl: "ko-KR", selectable: true, calendarStyle: "numeric", birthdayTerms: true, social: "ko_KR" },
  en: { nativeName: "English", englishName: "English", intl: "en-US", selectable: true, social: "en_US" },
  ga: { nativeName: "Gaeilge", englishName: "Irish", intl: "ga-IE", selectable: true, preview: true, social: "ga_IE" },
  jje: {
    nativeName: "제주어",
    englishName: "Jeju",
    iso6393: "jje",
    dir: "ltr",
    intl: "ko-KR",
    selectable: true,
    calendarStyle: "numeric",
    birthdayTerms: true,
    social: "jje_KR",
    font: "fonts/NanumBarunGothic-YetHangul.woff2"
  }
};

export const selectableLanguages = Object.keys(locales).filter((tag) => locales[tag].selectable);
export const discoverableLanguages = selectableLanguages.filter((tag) => !locales[tag].preview);
export const usesNumericCalendar = (lang) => locales[lang]?.calendarStyle === "numeric";
