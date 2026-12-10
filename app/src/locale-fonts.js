import { locales } from "./locales.js";

import { historicalHangul } from "./hangul.js";

export function registerLocaleFonts(basePath) {
  const style = document.createElement("style");
  for (const [lang, locale] of Object.entries(locales)) {
    if (!locale.font) continue;
    const url = new URL(basePath + locale.font, location.href);
    style.textContent += `@font-face {
      font-family: "Locale ${lang}";
      src: url(${JSON.stringify(url.href)}) format("woff2");
      font-display: swap;
    }`;
  }
  document.head.append(style);
}

export function updateHistoricalInputFont(input) {
  input.classList.toggle("historical-hangul", historicalHangul.test(input.value));
}
