import { label, upcoming, occurrence } from "./utility.js";
import "./styles.css";
import { captureMotion, finishMotion, prefersReducedMotion } from "./motion.js";
import { holidayPageTemplate, HOLIDAY_PICKER_MAX_YEAR } from "./holiday-page.js";
import { parseRoute, routePath } from "./routes.js";
import { syncMetadata } from "./metadata.js";
import { calculateMatches, calculateReverseMatches, getDisplayRows, isGregorianDate, lunarToSolar, isSupportedBirthdaySolar, BIRTHDAY_MIN_SOLAR, BIRTHDAY_MAX_SOLAR, BIRTHDAY_MIN_YEAR, MAX_YEAR, MIN_YEAR, REVERSE_MAX_YEAR } from "./calendar.js";
import { isInJulianInputRange, julianToGregorian } from "./julian.js";
import { formatIsoDate, formatLunar, formatSolar, formatYear } from "./format.js";
import { createBirthdayIcs, createReverseIcs, downloadTextFile } from "./ics.js";
import { discoverableLanguages, locales, selectableLanguages } from "./locales.js";
import { registerLocaleFonts, updateHistoricalInputFont } from "./locale-fonts.js";
import { translations } from "./translations.js";

const storageKeys = {
  lang: "super-saengil-language",
  theme: "super-saengil-theme",
  mode: "super-saengil-mode",
  birthdayTerm: "super-saengil-birthday-term",
  reverseUnlocked: "super-saengil-reverse-unlocked"
};

const noticeKey = "super-saengil-jeju-font-notice-dismissed";
let noticeObserver;
let fontNoticeDismissed = false;
try { fontNoticeDismissed = localStorage.getItem(noticeKey) === "true"; } catch {}

// The bare home URL is the entry point; explicit language/page links stay stable.
const entryRoute = parseRoute(location.pathname);
registerLocaleFonts(entryRoute.basePath);
if (entryRoute.isHome && entryRoute.lang === "ko") {
  const savedLanguage = localStorage.getItem(storageKeys.lang);
  const browserLanguage = (navigator.languages?.length ? navigator.languages : [navigator.language])
    .map((language) => language?.toLowerCase().split("-")[0])
    .find((language) => discoverableLanguages.includes(language));
  const language = selectableLanguages.includes(savedLanguage) ? savedLanguage : browserLanguage || "ko";
  if (language !== "ko") {
    history.replaceState(null, "", `${routePath({ ...entryRoute, lang: language })}${location.search}${location.hash}`);
  }
}

const state = {
  lang: parseRoute(location.pathname).lang,
  theme: localStorage.getItem(storageKeys.theme) || "system",
  mode: localStorage.getItem(storageKeys.mode) || "solar",
  julian: false,
  birthdayTerm: localStorage.getItem(storageKeys.birthdayTerm) || "birthday",
  searchMode: "normal",
  reverseMode: "solar",
  reverseJulian: false,
  reverseUnlocked: false,
  fields: { year: "", month: "", day: "", isLeapMonth: "false" },
  reverseFields: { ...todayFields(), isLeapMonth: "false" },
  result: null,
  reverseResult: null,
  error: "",
  password: "",
  passwordError: "",
  passwordModalOpen: false,
  passwordAction: "unlock",
  downloadModalOpen: false,
  downloadKind: "normal",
  downloadName: "",
  downloadStartYear: "",
  downloadEndYear: "",
  downloadMaxYear: "",
  downloadHonorificBirthday: false,
  downloadCreating: false,
  downloadCreatingCount: 0,
  copyMessage: "",
  expanded: false,
  holidayYear: new Date().getFullYear()
};

const ui = key => localizeBirthdayTerm(label(state.lang, key));
let yearView = "upcoming";
let birthdayQuery = location.search;
let preparedCalendar;
let themeTransitionTimer = null;
let languageTransition = null;

const app = document.querySelector("#app");
const media = window.matchMedia("(prefers-color-scheme: dark)");
media.addEventListener("change", () => {
  if (state.theme === "system") applyTheme();
});
window.addEventListener("popstate", () => {
  if (state.downloadModalOpen) closeDownloadModal();
  state.passwordModalOpen = false;
  if (!currentLegalPage() && location.search !== birthdayQuery) {
    state.fields = {year:"",month:"",day:"",isLeapMonth:"false"};
    state.error = "";
    birthdayQuery = location.search;
    state.result = null;
    state.julian = false;
    restoreFromUrl();
  }
  render();
});
app.addEventListener("click", event => {
  const link = event.target.closest(".utility-nav a, .back-link, .site-footer a");
  if (!link || event.defaultPrevented || link.target || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || event.button !== 0) return;
  event.preventDefault();
  const form = app.querySelector("#birthdayForm");
  if (form) syncFieldsFromForm(form);
  if (!currentLegalPage()) birthdayQuery = location.search;
  const target = link.pathname + (parseRoute(link.pathname).isHome ? birthdayQuery : "");
  if (target !== location.pathname + location.search) history.pushState(null, "", target);
  render();
  app.querySelector("main")?.setAttribute("tabindex", "-1");
  app.querySelector("main")?.focus({preventScroll:true});
  window.scrollTo(0,0);
});
function hideNoticeForVisit() {
  const notice = app.querySelector(".font-notice");
  if (!notice) return;
  noticeObserver?.disconnect();
  fontNoticeDismissed = true;
  notice.remove();
}
window.addEventListener("keydown", event => {
  if (event.key === "Escape" && !app.querySelector("dialog, .language-picker[open]")) {
    hideNoticeForVisit();
  }
});
window.addEventListener("pointerdown", (event) => {
  if (!event.target.closest(".font-notice, .header-controls, .modal-backdrop")) hideNoticeForVisit();
  const picker = app.querySelector(".language-picker[open]");
  if (picker && !picker.contains(event.target)) picker.open = false;
});

localStorage.removeItem(storageKeys.reverseUnlocked);
restoreFromUrl();
applyTheme();
render();

function t(key) {
  return localizeBirthdayTerm(translations[state.lang][key]);
}

function rawT(key) {
  return translations[state.lang][key];
}

function isHonorificBirthday() {
  return locales[state.lang].birthdayTerms && state.birthdayTerm === "honorific";
}

function localizeBirthdayTerm(value) {
  if (!isHonorificBirthday()) return value;
  if (typeof value === "string") return honorificBirthdayText(value);
  if (Array.isArray(value)) return value.map((item) => localizeBirthdayTerm(item));
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, localizeBirthdayTerm(item)]));
  }
  return value;
}

function honorificBirthdayText(value) {
  return value
    .replaceAll("Super Saengil", "Super Sangshin")
    .replaceAll("Saengil", "Sangshin")
    .replaceAll("슈퍼생일", "슈퍼생신")
    .replaceAll("생일", "생신");
}

function appName() {
  return localizeBirthdayTerm(translations.ko.appName);
}

function appSubtitle() {
  return localizeBirthdayTerm(translations.ko.subtitle);
}

function officialAppName() {
  return translations.ko.appName;
}

function officialAppSubtitle() {
  return translations.ko.subtitle;
}

function positionFontNotice() {
  const notice = app.querySelector(".font-notice");
  if (!notice) return;
  const controls = app.querySelector(".header-controls");
  const language = controls.querySelector(".control-stack");
  const page = notice.parentElement;
  const place = () => {
    const bounds = page.getBoundingClientRect();
    const picker = language.getBoundingClientRect();
    const center = picker.left + picker.width / 2 - bounds.left;
    const width = notice.offsetWidth;
    const left = Math.max(0, Math.min(center - width / 2, bounds.width - width));
    notice.style.left = left + "px";
    notice.style.top = controls.getBoundingClientRect().bottom - bounds.top + 10 + "px";
    notice.style.setProperty("--pointer", (center - left) + "px");
  };
  place();
  if (typeof ResizeObserver === "undefined") return;
  noticeObserver = new ResizeObserver(place);
  for (const node of [page, controls, language, app.querySelector(".topbar"), notice]) {
    noticeObserver.observe(node);
  }
}

function render() {
  noticeObserver?.disconnect();
  const previousMotion = captureMotion(app);
  const previousTab = app.querySelector('.tab[aria-selected="true"]')?.id;
  state.lang = parseRoute(location.pathname).lang;
  syncMetadata(parseRoute(location.pathname));
  const isReverse = state.reverseUnlocked && state.searchMode === "reverse";
  const legalPage = currentLegalPage();
  const headerAppName = legalPage === "privacy" || legalPage === "terms" ? officialAppName() : appName();
  const headerAppSubtitle = legalPage === "privacy" || legalPage === "terms" ? officialAppSubtitle() : appSubtitle();

  app.innerHTML = `
    <div class="app-background" aria-hidden="true"></div>
    <div class="page">
      <header class="topbar" ${state.downloadModalOpen || state.passwordModalOpen ? "inert" : ""}>
        <div class="brand">
          <span class="brand-icon" aria-label="${t("iconLogo")}">${brandIcon()}</span>
          <span>
            <span class="brand-title">${headerAppName}</span>
            <small>${headerAppSubtitle}</small>
          </span>
        </div>
        <nav class="utility-nav" aria-label="${appName()}">
          ${[["","conversion","calendar"],["holidays","holidays","calendarStar"],["history","historyTitle","book"]].map(([page,key,glyph]) =>
            `<a href="${pageHref(page)}" ${legalPage === page ? 'aria-current="page"' : ""}>${icon(glyph)}${page === "history" ? t(key) : ui(key)}</a>`).join("")}
        </nav>
        <div class="header-controls">
          <div class="control-stack">
            <details class="language-picker">
              <summary>
                ${t("languageLabel")} ${icon("chevronDown")}
              </summary>
              <div class="language-options" role="group" aria-label="${t("languageLabel")}">
                ${languageOptions().map(([value, label]) => languageButton(value, label)).join("")}
              </div>
            </details>
            <select class="setting-select mobile-setting-select" data-lang-select aria-label="${t("languageLabel")}">
              ${languageOptions().map(([value, label]) => `<option value="${value}" lang="${value}" ${state.lang === value ? "selected" : ""}>${label}</option>`).join("")}
            </select>
          </div>
          <div class="control-stack">
            <span>${t("appearanceLabel")}</span>
            <div class="segmented theme-toggle" role="group" aria-label="${t("appearanceLabel")}" style="--active-index: ${themeIndex()}">
              <span class="segment-indicator" aria-hidden="true"></span>
              ${themeButton("system", "monitor", t("system"))}
              ${themeButton("light", "sun", t("light"))}
              ${themeButton("dark", "moon", t("dark"))}
            </div>
            <select class="setting-select mobile-setting-select" data-appearance-select aria-label="${t("appearanceLabel")}">
              <option value="system" ${state.theme === "system" ? "selected" : ""}>${t("system")}</option>
              <option value="light" ${state.theme === "light" ? "selected" : ""}>${t("light")}</option>
              <option value="dark" ${state.theme === "dark" ? "selected" : ""}>${t("dark")}</option>
            </select>
          </div>
          ${birthdayTermControl()}
        </div>
      </header>

      ${legalPage ? legalPageTemplate(legalPage) : homePageTemplate(isReverse)}
      ${fontNoticeTemplate()}
      ${state.passwordModalOpen ? passwordModalTemplate() : ""}
      ${state.downloadModalOpen ? downloadModalTemplate() : ""}
    </div>
  `;
  bindEvents();
  positionFontNotice();
  const dialog = app.querySelector("dialog");
  if (dialog) {
    app.querySelector("main").inert = true;
    app.querySelector(".site-footer").inert = true;
    dialog.onkeydown = event => {
      if (event.key === "Escape") dialog.querySelector(".dialog-close")?.click();
    };
  }
  const selectedTab = app.querySelector('.tab[aria-selected="true"]');
  if (previousTab && selectedTab && selectedTab.id !== previousTab) {
    selectedTab.closest(".tabs").classList.add("tabs-changing");
  }
  finishMotion(app, previousMotion);
}

function homePageTemplate(isReverse) {
  return `
    <main>
      <section class="birthday-entry" aria-labelledby="birthdayFormTitle">
        ${birthdayTabsTemplate(isReverse)}
        <div class="input-card" id="birthdayEntryPanel" role="tabpanel" aria-labelledby="birthday-tab-${isReverse ? state.reverseMode : state.mode}">
          <button type="button" class="reset-button" data-reset-search aria-label="${escapeAttr(t("reset"))}" title="${escapeAttr(t("reset"))}">
            ${icon("reset")}<span>${t("reset")}</span>
          </button>
          ${isReverse ? reverseFormTemplate() : normalFormTemplate()}
        </div>
      </section>

      ${!state.result && !state.reverseResult ? infoSectionTemplate() : ""}

      <div class="live-region" role="status" aria-live="polite">${state.result || state.reverseResult ? t("completed") : state.error ? t(state.error) : ""}</div>
      ${isReverse && state.reverseResult ? reverseResultsTemplate() : ""}
      ${!isReverse && state.result ? resultsTemplate() : ""}
    </main>
    ${siteFooterTemplate()}
  `;
}

function birthdayTabsTemplate(isReverse) {
  const renderTab = isReverse ? reverseModeButton : tabButton;
  return `
    <div class="tabs${isReverse ? " reverse-tabs" : ""}" role="tablist" aria-label="${t(isReverse ? "reverseCalendarType" : "inputHelp")}">
      ${renderTab("solar", "sun", t("solarTab"))}
      ${renderTab("lunar", "moon", t("lunarTab"))}
    </div>
  `;
}

function normalFormTemplate() {
  return `
    <div class="birthday-heading">
      <h1 id="birthdayFormTitle" tabindex="-1">${state.julian ? t("julianHeading") : ui("prompt")}</h1>
      ${state.julian ? julianHelpTemplate() : state.mode === "solar" ? `
        <div class="solar-picker">
          <button type="button" class="calendar-picker-button" aria-label="${t("chooseSolarDate")}" title="${t("chooseSolarDate")}" aria-controls="solarDatePicker">
            ${icon("calendar")}
          </button>
          <input id="solarDatePicker" class="visually-hidden" type="date" min="${BIRTHDAY_MIN_SOLAR}" max="${BIRTHDAY_MAX_SOLAR}" tabindex="-1" aria-label="${t("chooseSolarDate")}" />
        </div>
      ` : ""}
    </div>
    <form id="birthdayForm" novalidate>
      <div class="field-grid ${state.mode === "lunar" ? "field-grid-lunar" : "field-grid-solar"}${state.julian ? " field-grid-julian" : ""}">
        ${numberField("year", t("birthYear"), BIRTHDAY_MIN_YEAR, MAX_YEAR, t("yearPlaceholder"), state.fields.year)}
        ${numberField("month", state.mode === "solar" ? t("birthMonth") : t("lunarMonth"), 1, 12, t("monthPlaceholder"), state.fields.month)}
        ${numberField("day", state.mode === "solar" ? t("birthDay") : t("lunarDay"), 1, state.mode === "solar" ? 31 : 30, t("dayPlaceholder"), state.fields.day)}
        ${state.mode === "lunar" ? monthTypeControl() : julianControlsTemplate()}
        <button class="primary-button" type="submit">
          ${icon("search")}<span>${t("check")}</span>
        </button>
      </div>
      ${searchModeControl()}
      <p id="formError" class="error" role="alert">${state.error ? t(state.error) : ""}</p>
    </form>
  `;
}

function julianHelpTemplate() {
  return `
    <details class="julian-help">
      <summary aria-label="${escapeAttr(t("julianHelpLabel"))}" aria-describedby="julianHelpText">
        <span aria-hidden="true">ⓘ</span>
      </summary>
      <p id="julianHelpText">${t("julianHelp")}</p>
    </details>
  `;
}

function julianControlsTemplate(julian = state.julian) {
  return `
    <div class="julian-controls" hidden>
      ${julian ? `
        <div role="status" aria-atomic="true">
          <div class="julian-equivalent" hidden>
            <span>${t("gregorianEquivalent")}</span>
            <time></time>
          </div>
        </div>
      ` : ""}
      <button type="button" class="julian-switch">${t(julian ? "enterGregorian" : "enterJulian")}</button>
    </div>
  `;
}

function reverseFormTemplate() {
  return `
    <div class="reverse-heading">
      ${state.reverseJulian ? `
        <div class="birthday-heading">
          <h1 id="birthdayFormTitle" tabindex="-1">${t("julianHeading")}</h1>
          ${julianHelpTemplate()}
        </div>
      ` : `<h1 id="birthdayFormTitle" tabindex="-1">${t("reverseTitle")}</h1>`}
      <p>${state.reverseMode === "solar" ? t("reverseSolarDescription") : t("reverseLunarDescription")}</p>
    </div>
    <form id="birthdayForm" data-reverse novalidate>
      <div class="field-grid ${state.reverseMode === "lunar" ? "reverse-field-grid reverse-field-grid-lunar" : "reverse-field-grid field-grid-solar"}${state.reverseJulian ? " field-grid-julian" : ""}">
        ${numberField("year", t("targetYear"), state.reverseJulian ? BIRTHDAY_MIN_YEAR : 1900, REVERSE_MAX_YEAR, String(new Date().getFullYear()), state.reverseFields.year)}
        ${numberField("month", state.reverseMode === "solar" ? t("targetMonth") : t("lunarMonth"), 1, 12, t("monthPlaceholder"), state.reverseFields.month)}
        ${numberField("day", state.reverseMode === "solar" ? t("targetDay") : t("lunarDay"), 1, state.reverseMode === "solar" ? 31 : 30, t("dayPlaceholder"), state.reverseFields.day)}
        ${state.reverseMode === "lunar" ? monthTypeControl("reverseIsLeapMonth", state.reverseFields.isLeapMonth) : julianControlsTemplate(state.reverseJulian)}
        <button class="primary-button" type="submit">
          ${icon("search")}<span>${t("check")}</span>
        </button>
      </div>
      ${searchModeControl()}
      <p id="formError" class="error" role="alert">${state.error ? t(state.error) : ""}</p>
    </form>
  `;
}

function themeButton(value, iconName, label) {
  return `
    <button type="button" class="segment" data-appearance="${value}" aria-pressed="${state.theme === value}">
      ${icon(iconName)}<span>${label}</span>
    </button>
  `;
}

// Keep these controls mounted so the selection indicator can transition.
function syncThemeControls() {
  app.querySelectorAll("[data-appearance]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.appearance === state.theme));
  });
  app.querySelector(".theme-toggle")?.style.setProperty("--active-index", themeIndex());
  const select = app.querySelector("[data-appearance-select]");
  if (select) select.value = state.theme;
}

function themeIndex() {
  return { system: 0, light: 1, dark: 2 }[state.theme] ?? 0;
}

function languageOptions() {
  const order = state.lang === "ko" ? ["ko", "en"] : ["en", "ko"];
  const remaining = selectableLanguages.filter((lang) => !order.includes(lang));
  return [...order, ...remaining].map((lang) => [lang, locales[lang].nativeName]);
}

function fontNoticeTemplate() {
  if (state.lang !== "jje" || fontNoticeDismissed) return "";
  return `
    <aside class="font-notice" aria-label="${escapeAttr(t("fontNoticeLabel"))}" ${state.downloadModalOpen || state.passwordModalOpen ? "inert" : ""}>
      <p lang="ko"><strong>한국어</strong> 일부 기기나 브라우저에서는 아래아 같은 제주어 옛한글 글자가 제대로 표시되지 않을 수 있습니다.</p>
      <p lang="jje"><strong>제주어</strong> 기기나 브라우저에 따라 제주어 아래아 ᄀᆞᇀ은 옛한글이 제대로 안 보일 수 이수다.</p>
      <button type="button" data-dismiss-font-notice aria-label="${escapeAttr(t("close"))}">${icon("x")}</button>
    </aside>`;
}

function languageButton(value, label) {
  return `
    <button type="button" class="segment" data-lang="${value}" lang="${value}" aria-pressed="${state.lang === value}">
      <span>${label}</span>
    </button>
  `;
}

function birthdayTermControl() {
  if (!locales[state.lang].birthdayTerms) return "";
  return `
    <fieldset class="birthday-term-control" aria-label="${escapeAttr(rawT("downloadBirthdayTermLabel"))}">
      <label>
        <input type="radio" name="birthdayTerm" value="birthday" ${state.birthdayTerm !== "honorific" ? "checked" : ""} />
        <span>생일</span>
      </label>
      <label>
        <input type="radio" name="birthdayTerm" value="honorific" ${state.birthdayTerm === "honorific" ? "checked" : ""} />
        <span>생신</span>
      </label>
    </fieldset>
  `;
}

function tabButton(value, iconName, label) {
  return `
    <button type="button" role="tab" class="tab" id="birthday-tab-${value}" aria-controls="birthdayEntryPanel" data-mode="${value}" aria-selected="${state.mode === value}" tabindex="${state.mode === value ? "0" : "-1"}">
      ${icon(iconName)}<span>${label}</span>
    </button>
  `;
}

function reverseModeButton(value, iconName, label) {
  return `
    <button type="button" role="tab" class="tab" id="birthday-tab-${value}" aria-controls="birthdayEntryPanel" data-reverse-mode="${value}" aria-selected="${state.reverseMode === value}" tabindex="${state.reverseMode === value ? "0" : "-1"}">
      ${icon(iconName)}<span>${label}</span>
    </button>
  `;
}

function numberField(name, label, min, max, placeholder, value = state.fields[name]) {
  return `
    <label class="field">
      <span>${label}</span>
      <span class="date-field-control">
        <input id="${name}" name="${name}" type="text" inputmode="numeric" pattern="[0-9]*" autocomplete="off" enterkeyhint="next" data-min="${min}" data-max="${max}" placeholder="${escapeAttr(placeholder)}" value="${escapeAttr(value)}"${name === "year" ? "" : " required"} />
        <span class="date-field-check" aria-hidden="true">${icon("check")}</span>
      </span>
    </label>
  `;
}

function searchModeControl() {
  if (!state.reverseUnlocked) return "";
  return `
    <fieldset class="search-mode-control">
      <legend>${t("searchMode")}</legend>
      <div class="search-mode-options">
        <label class="month-choice">
          <input type="radio" name="searchMode" value="normal"${state.searchMode !== "reverse" ? " checked" : ""} />
          <span>${t("normalSearch")}</span>
        </label>
        <label class="month-choice">
          <input type="radio" name="searchMode" value="reverse"${state.searchMode === "reverse" ? " checked" : ""} />
          <span>${t("reverseSearch")}</span>
        </label>
      </div>
    </fieldset>
  `;
}

function monthTypeControl(name = "isLeapMonth", value = state.fields.isLeapMonth) {
  return `
    <fieldset class="month-type">
      <legend>${t("monthType")}</legend>
      <div class="month-type-options">
        <label class="month-choice">
          <input type="radio" name="${name}" value="false"${value !== "true" ? " checked" : ""} />
          <span>${t("regularMonth")}</span>
        </label>
        <label class="month-choice">
          <input type="radio" name="${name}" value="true"${value === "true" ? " checked" : ""} />
          <span>${t("leapMonth")}</span>
        </label>
      </div>
      <p>${t("leapMonthHelp")}</p>
    </fieldset>
  `;
}

function infoSectionTemplate() {
  const cards = [
    { iconName: "search", tone: "blue", title: t("infoCard1Title"), body: t("infoCard1Body") },
    { iconName: "calendar", tone: "green", title: t("infoCard2Title"), body: t("infoCard2Body") },
    { iconName: "download", tone: "purple", title: t("infoCard3Title"), body: t("infoCard3Body") }
  ];
  return `
    <section class="info-section" aria-labelledby="infoTitle">
      <div class="info-copy">
        <h2 id="infoTitle">${infoHeadlineTemplate()}</h2>
        <p>${t("infoSubheadline")}</p>
      </div>
      <div class="info-cards">
        ${cards.map((card) => `
          <article class="info-card">
            <span class="info-icon ${card.tone}" aria-hidden="true">${icon(card.iconName)}</span>
            <h3>${card.title}</h3>
            <p>${card.body}</p>
          </article>
        `).join("")}
      </div>
    </section>
  `;
}

function infoHeadlineTemplate() {
  return t("infoHeadline").replace(/\.$/, secretPeriodTemplate());
}

function secretPeriodTemplate() {
  return `<button type="button" class="secret-period" aria-label="${escapeAttr(t("passwordTitle"))}">.</button>`;
}

function passwordModalTemplate() {
  return `
    <div class="modal-backdrop" role="presentation">
      <dialog class="password-dialog" open aria-labelledby="passwordTitle">
        <button type="button" class="dialog-close" data-close-password aria-label="${escapeAttr(t("close"))}">
          ${icon("x")}
        </button>
        <form id="passwordForm" novalidate>
          <h2 id="passwordTitle">${t("passwordTitle")}</h2>
          <label class="field password-field">
            <span class="visually-hidden">${t("passwordTitle")}</span>
            <input id="passwordInput" name="password" type="password" autocomplete="off" placeholder="${escapeAttr(t("passwordPlaceholder"))}" value="${escapeAttr(state.password)}" />
          </label>
          <p class="error password-error" role="alert">${state.passwordError ? t(state.passwordError) : ""}</p>
          <button class="primary-button password-unlock" type="submit">${t("unlock")}</button>
        </form>
      </dialog>
    </div>
  `;
}

function downloadModalTemplate() {
  if (state.downloadCreating) return downloadCreatingTemplate();
  const bounds = getDownloadBounds();
  const startYear = Number(state.downloadStartYear);
  const endYear = Number(state.downloadEndYear);
  const eventCount = getDownloadEventCount(state.downloadKind, startYear, endYear);
  const rangeStyle = downloadRangeStyle(bounds.startYear, bounds.maxYear, startYear, endYear);
  return `
    <div class="modal-backdrop" role="presentation">
      <dialog class="password-dialog download-dialog" open aria-labelledby="downloadTitle">
        <button type="button" class="dialog-close" data-close-download aria-label="${escapeAttr(t("close"))}">
          ${icon("x")}
        </button>
        <form id="downloadForm" novalidate>
          <h2 id="downloadTitle">${t("downloadTitle")}</h2>
          <p class="dialog-help">${t("downloadNameHelp")}</p>
          <label class="field password-field">
            <span class="visually-hidden">${t("downloadNameLabel")}</span>
            <input id="downloadNameInput" name="downloadName" type="text" autocomplete="name" placeholder="${escapeAttr(t("downloadNamePlaceholder"))}" value="${escapeAttr(state.downloadName)}" />
          </label>
          ${locales[state.lang].birthdayTerms ? `
            <fieldset class="birthday-term-choice" aria-label="${escapeAttr(rawT("downloadBirthdayTermLabel"))}">
              <label>
                <input type="radio" name="downloadBirthdayTerm" value="birthday" ${state.downloadHonorificBirthday ? "" : "checked"} />
                <span>생일</span>
              </label>
              <label>
                <input type="radio" name="downloadBirthdayTerm" value="honorific" ${state.downloadHonorificBirthday ? "checked" : ""} />
                <span>생신</span>
              </label>
            </fieldset>
          ` : ""}
          ${state.downloadKind === "normal" ? `<select id="preset" aria-label="${ui("custom")}">
            ${Object.keys(calendarRanges()).map(key => `<option value="${key}" ${state.preset===key ? "selected" : ""}>${ui(key)}</option>`).join("")}
            <option value="custom" ${state.preset==="custom" ? "selected" : ""}>${ui("custom")}</option>
          </select>` : ""}
          <div class="download-range">
            <div class="download-range-copy">
              <div>
                <span>${t("downloadStartYearLabel")}</span>
                <strong data-download-start-text>${formatYear(startYear, state.lang)}</strong>
              </div>
              <div>
                <span>${t("downloadEndYearLabelShort")}</span>
                <strong data-download-end-text>${formatYear(endYear, state.lang)}</strong>
              </div>
              <strong class="download-count" data-download-count-text>${t("downloadCountValue").replace("{count}", String(eventCount))}</strong>
            </div>
            <div class="dual-range" style="${rangeStyle}">
              <div class="dual-range-track" aria-hidden="true"></div>
              <input
                id="downloadStartYear"
                name="downloadStartYear"
                type="range"
                min="${bounds.startYear}"
                max="${bounds.maxYear}"
                value="${state.downloadStartYear}"
                step="1"
                aria-label="${escapeAttr(t("downloadStartYearAria"))}"
                data-download-start-year
              />
              <input
                id="downloadEndYear"
                name="downloadEndYear"
                type="range"
                min="${bounds.startYear}"
                max="${bounds.maxYear}"
                value="${state.downloadEndYear}"
                step="1"
                aria-label="${escapeAttr(t("downloadEndYearLabel"))}"
                data-download-end-year
              />
            </div>
          </div>
          <button class="primary-button password-unlock" type="submit">${t("downloadCalendar")}</button>
        </form>
      </dialog>
    </div>
  `;
}

function downloadCreatingTemplate() {
  const title = t("downloadReadyTitle");
  const body = t("downloadReadyBody");
  const countText = t("downloadWarningCount").replace(
    "{count}",
    String(state.downloadCreatingCount)
  );

  return `
    <div class="modal-backdrop" role="presentation">
      <dialog class="password-dialog download-dialog download-creating-dialog" open aria-labelledby="downloadCreatingTitle">
        <button type="button" class="dialog-close" data-close-download aria-label="${escapeAttr(t("close"))}">
          ${icon("x")}
        </button>
        <div class="download-ready-icon" aria-hidden="true">${icon("check")}</div>
        <h2 id="downloadCreatingTitle">${title}</h2>
        <p class="dialog-help">${body}</p>
        <div class="download-warning">
          <p>${countText}</p>
          <p>${t("downloadWarningManual")}</p>
        </div>
        <details class="import-help"><summary>${ui("import")}</summary><p>${ui("hints")}</p></details>
        <button type="button" class="primary-button download-ready-button" data-confirm-download>
          ${t("downloadCalendar")}
        </button>
      </dialog>
    </div>
  `;
}

function legalPageTemplate(page) {
  if (page === "holidays") return holidayPageTemplate(state.lang, state.holidayYear, homeHref(), rawT("backToHome")) + siteFooterTemplate();
  if (page === "updates") return updateLogTemplate();
  if (page === "history") return historyPageTemplate();

  const pageTitle = page === "privacy" ? rawT("privacyTitle") : rawT("termsTitle");
  const pageUpdated = page === "privacy" ? rawT("privacyUpdated") : rawT("termsUpdated");
  const pageIntro = page === "privacy" ? rawT("privacyIntro") : rawT("termsIntro");
  const pageSections = page === "privacy" ? rawT("privacySections") : rawT("termsSections");
  return `
    <main>
      <article class="legal-card" aria-labelledby="legalTitle">
        <a class="back-link" href="${homeHref()}">${icon("calendar")}<span>${rawT("backToHome")}</span></a>
        <header class="legal-header">
          <h1 id="legalTitle">${pageTitle}</h1>
          <p>${pageUpdated}</p>
        </header>
        <div class="legal-body">
          ${honorificLegalNoticeTemplate()}
          ${pageIntro.map((paragraph) => `<p>${paragraph}</p>`).join("")}
          ${pageSections.map((section, index) => `
            <section class="legal-section" aria-labelledby="legalSection${index + 1}">
              <h2 id="legalSection${index + 1}">${section.title}</h2>
              ${section.body.map((paragraph) => legalParagraphTemplate(page, paragraph)).join("")}
            </section>
          `).join("")}
        </div>
      </article>
    </main>
    ${siteFooterTemplate()}
  `;
}

function historyPageTemplate() {
  return `
    <main>
      <article class="legal-card history-card" aria-labelledby="legalTitle">
        <a class="back-link" href="${homeHref()}">${icon("calendar")}<span>${t("backToHome")}</span></a>
        <header class="legal-header">
          <h1 id="legalTitle">${rawT("historyTitle")}</h1>
        </header>
        <div class="legal-body history-body">
          ${rawT("historySections").map((section, index) => {
            const tag = section.kind === "note" ? "aside" : "section";
            const treatment = section.kind === "note" ? " legal-note history-note" : section.kind === "conclusion" ? " history-conclusion" : "";
            return `
              <${tag} class="legal-section history-section${treatment}" aria-labelledby="historySection${index + 1}">
                <h2 id="historySection${index + 1}">${section.title}</h2>
                ${section.body.map((paragraph) => `<p>${paragraph}</p>`).join("")}
              </${tag}>
            `;
          }).join("")}
        </div>
      </article>
    </main>
    ${siteFooterTemplate()}
  `;
}

function honorificLegalNoticeTemplate() {
  if (!isHonorificBirthday()) return "";
  return `
    <p class="legal-note">
      ${state.lang === "jje" ? rawT("honorificLegalNotice") : "슈퍼생일은 앱의 공식 명칭입니다. 슈퍼생신은 한국어 화면에서 선택할 수 있는 표시 방식이며, 별도의 서비스나 법적 명칭이 아닙니다."}
    </p>
  `;
}

function updateLogTemplate() {
  return `
    <main>
      <article class="legal-card update-log-card" aria-labelledby="legalTitle">
        <a class="back-link" href="${homeHref()}">${icon("calendar")}<span>${t("backToHome")}</span></a>
        <header class="legal-header">
          <h1 id="legalTitle">${t("updatesTitle")}</h1>
          <p>${t("updatesUpdated")}</p>
        </header>
        <div class="legal-body update-log-body">
          <p>${t("updatesIntro")}</p>
          <div class="updates-list">
            ${t("updatesEntries").map((entry, index) => `
              <section class="update-entry" aria-labelledby="updateEntry${index + 1}">
                <header>
                  <h2 id="updateEntry${index + 1}">${entry.version}</h2>
                  ${entry.dateIso ? `<time datetime="${entry.dateIso}">${entry.date}</time>` : `<span class="update-status">${entry.date}</span>`}
                </header>
                <ul>
                  ${entry.items.map((item) => `<li>${item}</li>`).join("")}
                </ul>
              </section>
            `).join("")}
          </div>
        </div>
      </article>
    </main>
    ${siteFooterTemplate()}
  `;
}

function legalParagraphTemplate(page, paragraph) {
  if (page === "terms" && paragraph.includes("Privacy Policy")) {
    return `<p>${paragraph.replace("Privacy Policy", `<a href="${privacyHref()}">Privacy Policy</a>`)}</p>`;
  }
  if (page === "terms" && paragraph.includes("개인정보 처리방침")) {
    return `<p>${paragraph.replace("개인정보 처리방침", `<a href="${privacyHref()}">개인정보 처리방침</a>`)}</p>`;
  }
  return `<p>${paragraph}</p>`;
}

function siteFooterTemplate() {
  return `
    <footer class="site-footer">
      <a href="${privacyHref()}">${t("privacyLink")}</a>
      <a href="${termsHref()}">${t("termsLink")}</a>
      <a href="${updatesHref()}">${t("updatesLink")}</a>
      <a data-feedback href="${feedbackHref()}" target="_blank" rel="noopener noreferrer">${t("feedbackLink")}</a>
    </footer>
  `;
}

function resultsTemplate() {
  const result = state.result;
  const future = upcoming(result.rows);
  const next = future[0]?.recurrentSolar;
  const match = future.find(row => row.isMatch)?.recurrentSolar;
  const start = new Date().getFullYear();
  const rows = yearView === "all" ? result.rows : yearView === "matches"
    ? result.rows.filter(row => row.isMatch) : result.rows.filter(row => (row.recurrentSolar?.year ?? row.year) >= start).slice(0,5);
  return `
    <section id="searchResults" class="summary-card overview" aria-labelledby="nextTitle" tabindex="-1">
      <div class="section-heading-with-action">
        <div class="next-date">
          <h2 id="nextTitle">${ui("next")}</h2>
          ${next ? occurrence(next, state.lang) : ui("none")}
        </div>
        ${downloadButtonTemplate("normal")}
      </div>
      <div class="converted">
        <strong>${t("converted")}</strong>
        <span>${formatSolar(result.solarBirthday,state.lang)}</span>
        <span>${formatLunar(result.lunarBirthday,state.lang)}</span>
      </div>
      ${result.lunarBirthday.isLeapMonth ? `<p class="recurrence">${t("recurrenceNoteLeap")}</p>` : ""}
    </section>
    <section class="coincidence" aria-labelledby="matchingTitle">
      <div><h2 id="matchingTitle">${ui("coincidence")}</h2>
      ${match ? occurrence(match,state.lang) : ui("none")}</div>
      <div><strong>${t("matchingYears")}</strong>
      <p>${t("matchingDescription")}</p>
      ${result.matches.length ? `<div class="year-chips">${result.matches.map(y => `<span class="year-chip">${formatYear(y,state.lang)}</span>`).join("")}</div>` : t("noMatchesTitle")}</div>
    </section>
    <section class="table-section" aria-labelledby="allYearsTitle">
      <h2 id="allYearsTitle">${t("gregorianLunarBirthday")}</h2>
      <div class="year-views" role="group" aria-labelledby="allYearsTitle">
        ${[["upcoming",ui("upcoming")],["matches",t("matchingYears")],["all",t("allYears")]].map(([id,name]) =>
          `<button type="button" data-view="${id}" aria-pressed="${yearView===id}">${name}</button>`).join("")}
      </div>
      ${rows.length ? tableTemplate(rows) : `<p>${yearView==="matches" ? t("noMatchesBody") : ui("none")}</p>`}
      <p class="footer-note">${t("footerNote")}</p>
    </section>
  `;
}

function reverseResultsTemplate() {
  const { reverseResult } = state;
  const missingCount = reverseResult.rows.filter((row) => row.missingReason).length;
  return `
    <section id="searchResults" class="summary-card reverse-results" aria-labelledby="reverseMatchingTitle" tabindex="-1">
      <div class="section-heading section-heading-with-action">
        <div class="heading-copy">
          <span class="mini-icon">${icon("calendar")}</span>
          <div>
            <h2 id="reverseMatchingTitle">${t("matchingYears")}</h2>
            <p>${t("reverseYearRange")}</p>
          </div>
        </div>
        ${downloadButtonTemplate("reverse")}
      </div>
      <div class="converted">
        <strong>${t("targetDate")}</strong>
        <span>${formatSolar(reverseResult.targetDate, state.lang, false)}</span>
        <span>${formatLunar(reverseResult.targetLunarBirthday, state.lang, false)}</span>
      </div>
      <p class="result-copy">${t("reverseMatchingDescription")}</p>
      ${missingCount ? `<p class="recurrence">${t("missingReverseDates")}: ${missingCount}</p>` : ""}
      ${reverseSummaryYearsTemplate(reverseResult.matches)}
      <button type="button" id="copyResults" class="copy-button">
        ${icon("copy")}<span>${t(state.copyMessage || "copyResults")}</span>
      </button>
    </section>
    <section class="table-section" aria-labelledby="reverseAllYearsTitle">
      <div class="section-heading">
        <span class="mini-icon">${icon("celebration")}</span>
        <div>
          <h2 id="reverseAllYearsTitle">${t("allYears")}</h2>
          <p>${t("reverseYearRange")}</p>
        </div>
      </div>
      ${reverseTableTemplate(reverseResult.rows)}
      <p class="footer-note">${t("footerNote")}</p>
    </section>
  `;
}

function downloadButtonTemplate(kind) {
  return `
    <button type="button" class="download-button" data-download-ics="${kind}" aria-label="${kind==="normal" ? ui("add") : escapeAttr(t("downloadCalendar"))}" title="${escapeAttr(t("downloadCalendar"))}">
      ${icon("calendarPlus")}${kind==="normal" ? ui("add") : ""}
    </button>
  `;
}

function reverseSummaryYearsTemplate(matches) {
  if (!matches.length) {
    return `
      <div class="empty-state">
        <strong>${t("noMatchesTitle")}</strong>
        <span>${t("noMatchesBody")}</span>
      </div>
    `;
  }
  const preview = matches.length > 6 ? [...matches.slice(0, 3), ...matches.slice(-3)] : matches;
  return `
    <div class="year-chips reverse-year-chips">
      ${preview.map((row) => `<span class="year-chip">${formatYear(row.year, state.lang)}</span>`).join("")}
      ${matches.length > preview.length ? `<span class="year-chip muted-year-chip">${t("moreYears").replace("{count}", String(matches.length - preview.length))}</span>` : ""}
    </div>
  `;
}

function tableTemplate(rows) {
  return `
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>${t("year")}</th>
            <th>${t("solarBirthday")}</th>
            <th>${t("gregorianLunarBirthday")}</th>
            <th>${t("lunarBirthday")}</th>
            <th>${t("match")}</th>
          </tr>
        </thead>
        <tbody>
          ${rows.map(tableRow).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function reverseTableTemplate(rows) {
  const display = getDisplayRows(rows, state.expanded);
  const allRows = display.hasControl ? [...display.before, "control", ...display.middle, ...display.after] : display.before;
  return `
    <div class="table-wrap">
      <table class="reverse-table">
        <thead>
          <tr>
            <th>${t("year")}</th>
            <th>${t("solarBirthDate")}</th>
            <th>${t("gregorianLunarBirthday")}</th>
            <th>${t("lunarBirthDate")}</th>
            <th>${t("match")}</th>
          </tr>
        </thead>
        <tbody>
          ${allRows.map((row) => row === "control" ? reverseExpandRow(display.omitted) : reverseTableRow(row)).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function reverseExpandRow(omitted) {
  return `
    <tr class="expand-row">
      <td colspan="5">
        <button type="button" id="expandButton" class="expand-button" aria-expanded="${state.expanded}">
          ${state.expanded ? t("collapse") : t("expand")}
          <small>${state.expanded ? t("hide") : `${t("showAll")} · ${omitted}`}</small>
        </button>
      </td>
    </tr>
  `;
}

function reverseTableRow(row) {
  return `
    <tr class="${row.isMatch ? "matched" : ""}">
      <td class="result-year">${formatYear(row.year, state.lang)}</td>
      <td data-label="${escapeAttr(t("solarBirthDate"))}">${row.solarBirthday ? formatIsoDate(row.solarBirthday) : `<span class="muted">${t("missing")}</span>`}</td>
      <td data-label="${escapeAttr(t("gregorianLunarBirthday"))}">${row.recurrentSolar ? formatSolar(row.recurrentSolar, state.lang, false) : `<span class="muted">${t("missing")}</span>`}</td>
      <td data-label="${escapeAttr(t("lunarBirthDate"))}">${row.lunarBirthday ? formatLunar(row.lunarBirthday, state.lang, false) : `<span class="muted">${t("missing")}</span>`}</td>
      <td class="result-status">${statusCell(row)}</td>
    </tr>
  `;
}

function tableRow(row) {
  return `
    <tr class="${row.isMatch ? "matched" : ""}">
      <td class="result-year">${formatYear(row.year, state.lang)}</td>
      <td data-label="${escapeAttr(t("solarBirthday"))}">${formatSolar(row.solarBirthday, state.lang, false)}</td>
      <td data-label="${escapeAttr(t("gregorianLunarBirthday"))}">${row.recurrentSolar ? formatSolar(row.recurrentSolar, state.lang, false) : `<span class="muted">${t("missing")}</span>`}</td>
      <td data-label="${escapeAttr(t("lunarBirthday"))}">${formatLunar(row.lunarBirthday, state.lang, false)}</td>
      <td class="result-status">${statusCell(row)}</td>
    </tr>
  `;
}

function statusCell(row) {
  if (row.isMatch) {
    return `<span class="status yes">${icon("check")}<span>${t("matchLabel")}</span></span>`;
  }
  return `<span class="status no">${icon("x")}<span>${row.missingReason ? t("missing") : t("noMatch")}</span></span>`;
}

function bindEvents() {
  app.querySelectorAll("[data-view]").forEach(button => button.onclick = () => {
    yearView = button.dataset.view;
    render();
    app.querySelector('[data-view][aria-pressed="true"]').focus({preventScroll:true});
  });
  app.querySelector("[data-current-year]")?.addEventListener("click", () => {
    state.holidayYear = new Date().getFullYear();
    render();
    app.querySelector("#holidayYear").focus();
  });
  app.querySelector("[data-jump]")?.addEventListener("click", () => {
    const row = [...app.querySelectorAll(".next-holiday")].find(el => el.getClientRects().length);
    if (!row) return;
    if (row.tagName === "DETAILS") row.open = true;
    row.tabIndex = -1;
    row.focus({preventScroll:true});
    row.scrollIntoView({block:"center",behavior:prefersReducedMotion() ? "instant" : "smooth"});
  });
  app.querySelector('#holidayYear')?.addEventListener('change', (event) => {
    const year = Number(event.target.value);
    if (!Number.isInteger(year) || year < MIN_YEAR || year > HOLIDAY_PICKER_MAX_YEAR) return;
    state.holidayYear = year;
    render();
    app.querySelector('#holidayYear')?.focus({ preventScroll: true });
  });
  app.querySelectorAll('[data-holiday-year]').forEach((button) => {
    button.addEventListener('click', () => {
      const direction = button.dataset.holidayYear;
      state.holidayYear = Math.max(MIN_YEAR, Math.min(HOLIDAY_PICKER_MAX_YEAR, state.holidayYear + Number(direction)));
      render();
      app.querySelector(`[data-holiday-year="${direction}"]`)?.focus({ preventScroll: true });
    });
  });
  document.querySelector("[data-reset-search]")?.addEventListener("click", () => {
    resetSearch();
    render();
  });

  const languagePicker = app.querySelector(".language-picker");
  if (state.lang === "jje") {
    app.querySelector("[data-feedback]")?.addEventListener("click", showFeedbackNotice);
  }
  const dismissNotice = app.querySelector("[data-dismiss-font-notice]");
  dismissNotice?.addEventListener("click", () => {
    hideNoticeForVisit();
    try { localStorage.setItem(noticeKey, "true"); } catch {}
    const selector = window.matchMedia("(max-width: 620px)").matches
      ? app.querySelector("[data-lang-select]")
      : languagePicker.querySelector("summary");
    selector.focus({ preventScroll: true });
  });

  const nameInput = app.querySelector("#downloadNameInput");
  if (nameInput) {
    updateHistoricalInputFont(nameInput);
    nameInput.addEventListener("input", () => {
      state.downloadName = nameInput.value;
      updateHistoricalInputFont(nameInput);
    });
  }
  languagePicker?.addEventListener("focusout", (event) => {
    // Safari can blur the summary without moving focus to the clicked button.
    if (event.relatedTarget && !languagePicker.contains(event.relatedTarget)) {
      languagePicker.open = false;
    }
  });
  languagePicker?.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && languagePicker.open) {
      languagePicker.open = false;
      languagePicker.querySelector("summary").focus();
    }
  });

  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.addEventListener("click", () => {
      languagePicker.querySelector("summary").focus();
      languagePicker.open = false;
      switchLanguage(button.dataset.lang, true);
    });
  });

  document.querySelectorAll("[data-appearance]").forEach((button) => {
    button.addEventListener("click", () => {
      state.theme = button.dataset.appearance;
      localStorage.setItem(storageKeys.theme, state.theme);
      applyTheme();
      syncThemeControls();
    });
  });

  document.querySelectorAll('input[name="birthdayTerm"]').forEach((input) => {
    input.addEventListener("change", () => {
      state.birthdayTerm = input.value === "honorific" ? "honorific" : "birthday";
      localStorage.setItem(storageKeys.birthdayTerm, state.birthdayTerm);
      state.downloadHonorificBirthday = isHonorificBirthday();
      render();
    });
  });

  document.querySelector("[data-lang-select]")?.addEventListener("change", (event) => {
    switchLanguage(event.currentTarget.value);
  });

  document.querySelector("[data-appearance-select]")?.addEventListener("change", (event) => {
    state.theme = event.currentTarget.value;
    localStorage.setItem(storageKeys.theme, state.theme);
    applyTheme();
    syncThemeControls();
  });

  app.querySelector(".tabs")?.addEventListener("keydown", (event) => {
    if (!(event.target.matches(".tab") && ["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key))) return;
    event.preventDefault();
    const tabs = event.currentTarget.querySelectorAll(".tab");
    const next = event.key === "Home" ? tabs[0] : event.key === "End" ? tabs[1]
      : tabs[event.target === tabs[0] ? 1 : 0];
    if (next !== event.target) {
      next.focus();
      next.click();
    }
  });

  document.querySelectorAll("[data-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      if (state.mode === button.dataset.mode) return;
      history.replaceState(null,"",location.pathname);
      state.julian = false;
      state.mode = button.dataset.mode;
      localStorage.setItem(storageKeys.mode, state.mode);
      state.error = "";
      state.result = null;
      render();
    });
  });

  document.querySelectorAll("[data-reverse-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      if (state.reverseMode !== button.dataset.reverseMode) state.reverseJulian = false;
      state.reverseMode = button.dataset.reverseMode;
      state.error = "";
      state.reverseResult = null;
      state.copyMessage = "";
      state.expanded = false;
      render();
    });
  });

  document.querySelectorAll('input[name="searchMode"]').forEach((input) => {
    input.addEventListener("change", () => {
      state.searchMode = input.value;
      state.error = "";
      state.result = null;
      state.reverseResult = null;
      state.expanded = false;
      render();
    });
  });

  const secretPeriod = document.querySelector(".secret-period");
  if (secretPeriod) {
    secretPeriod.addEventListener("click", () => {
      state.passwordAction = state.reverseUnlocked && state.searchMode === "reverse" ? "lock" : "unlock";
      state.passwordModalOpen = true;
      state.password = "";
      state.passwordError = "";
      render();
      document.querySelector("#passwordInput")?.focus();
    });
  }

  const passwordForm = document.querySelector("#passwordForm");
  if (passwordForm) {
    passwordForm.addEventListener("submit", (event) => {
      event.preventDefault();
      unlockReverseSearch(new FormData(passwordForm).get("password") || "");
    });
  }

  const closePasswordButton = document.querySelector("[data-close-password]");
  if (closePasswordButton) {
    closePasswordButton.addEventListener("click", () => {
      state.passwordModalOpen = false;
      state.password = "";
      state.passwordError = "";
      state.passwordAction = "unlock";
      render();
    });
  }

  const downloadForm = document.querySelector("#downloadForm");
  if (downloadForm) {
    downloadForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const form = new FormData(downloadForm);
      state.downloadName = String(form.get("downloadName") || "").trim();
      state.downloadHonorificBirthday = form.get("downloadBirthdayTerm") === "honorific";
      setDownloadYears(form.get("downloadStartYear") || state.downloadStartYear, form.get("downloadEndYear") || state.downloadEndYear);
      startCalendarDownload();
    });
  }

  const preset = document.querySelector("#preset");
  if (preset) preset.onchange = () => {
    state.preset = preset.value;
    if (preset.value === "custom") return;
    setDownloadYears(...calendarRanges()[preset.value]);
    document.querySelector("#downloadStartYear").value = state.downloadStartYear;
    document.querySelector("#downloadEndYear").value = state.downloadEndYear;
    updateDownloadRangeDisplay();
  };
  bindDownloadRangeInput("[data-download-start-year]");
  bindDownloadRangeInput("[data-download-end-year]");

  const closeDownloadButton = document.querySelector("[data-close-download]");
  if (closeDownloadButton) {
    closeDownloadButton.addEventListener("click", () => {
      closeDownloadModal();
      render();
    });
  }

  document.querySelector("[data-confirm-download]")?.addEventListener("click", () => {
    downloadCalendar();
  });

  const solarDatePicker = document.querySelector("#solarDatePicker");
  document.querySelector(".calendar-picker-button")?.addEventListener("click", () => {
    const [year, month, day] = ["year", "month", "day"].map((name) => Number(document.getElementById(name).value));
    solarDatePicker.value = isSupportedBirthdaySolar({ year, month, day })
      ? `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`
      : "";
    try {
      solarDatePicker.showPicker();
    } catch {
      // Keep a usable native date field when programmatic pickers are unavailable.
      solarDatePicker.classList.remove("visually-hidden");
      solarDatePicker.tabIndex = 0;
      solarDatePicker.focus();
    }
  });
  solarDatePicker?.addEventListener("change", () => {
    if (!solarDatePicker.value || !solarDatePicker.validity.valid) return;
    const values = solarDatePicker.value.split("-");
    ["year", "month", "day"].forEach((name, index) => {
      state.fields[name] = String(Number(values[index]));
      document.getElementById(name).value = state.fields[name];
    });
    submit();
  });

  const formElement = document.querySelector("#birthdayForm");
  if (formElement) {
    const julianControls = formElement.querySelector(".julian-controls");
    const reverse = formElement.hasAttribute("data-reverse");
    julianControls?.querySelector(".julian-switch").addEventListener("click", () => {
      syncFieldsFromForm(formElement);
      const mode = reverse ? "reverseJulian" : "julian";
      state[mode] = !state[mode];
      const { year, month, day } = reverse ? state.reverseFields : state.fields;
      const validate = reverse ? validateReverseInput : validateInput;
      state.error = state[mode] ? "" : validate(Number(year || new Date().getFullYear()), Number(month), Number(day), false);
      if (reverse) {
        state.reverseResult = null;
        state.copyMessage = "";
      } else {
        state.result = null;
        const url = new URL(location.href);
        for (const key of ["calendar", "year", "month", "day", "leap"]) url.searchParams.delete(key);
        history.replaceState(null, "", url);
      }
      render();
      app.querySelector("#birthdayFormTitle").focus({ preventScroll: true });
    });
    const julianHelp = app.querySelector(".julian-help");
    julianHelp?.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && julianHelp.open) {
        julianHelp.open = false;
        julianHelp.querySelector("summary").focus();
      }
    });
    const refreshChecks = (event) => {
      if (event) {
        syncFieldsFromForm(formElement);
        formElement.querySelectorAll("[aria-invalid]").forEach(input => {
          input.removeAttribute("aria-invalid");
          input.removeAttribute("aria-describedby");
        });
        state.error = "";
        formElement.querySelector("#formError").textContent = "";
      }
      if (event && !reverse && state.result) {
        state.result = null;
        app.querySelectorAll(".overview,.coincidence,.table-section").forEach(el => el.remove());
        app.querySelector(".live-region").textContent = "";
        history.replaceState(null,"",location.pathname);
      }
      const filled = ["year","month","day"].some(id => formElement.elements[id]?.value);
      app.querySelector("[data-reset-search]").hidden = !filled;
      updateDateFieldChecks(formElement);
      if (!julianControls) return;
      const julian = reverse ? state.reverseJulian : state.julian;
      if (event && julian) {
        state.error = "";
        syncFieldsFromForm(formElement);
      }
      updateJulianControls(formElement, julianControls, julian, reverse);
    };
    refreshChecks();
    formElement.addEventListener("input", refreshChecks);
    formElement.addEventListener("change", refreshChecks);
    formElement.addEventListener("submit", (event) => {
      event.preventDefault();
      syncFieldsFromForm(event.currentTarget);
      submit();
    });
  }

  const primaryButton = document.querySelector(".primary-button");
  if (primaryButton && formElement) {
    primaryButton.addEventListener("click", (event) => {
      event.preventDefault();
      syncFieldsFromForm(formElement);
      submit();
    });
  }

  const expandButton = document.querySelector("#expandButton");
  if (expandButton) {
    expandButton.addEventListener("click", () => {
      const top = expandButton.getBoundingClientRect().top;
      state.expanded = !state.expanded;
      render();
      const next = document.querySelector("#expandButton");
      if (next) window.scrollBy({ top: next.getBoundingClientRect().top - top });
    });
  }

  const copyButton = document.querySelector("#copyResults");
  if (copyButton) {
    copyButton.addEventListener("click", () => copyReverseResults());
  }

  document.querySelectorAll("[data-download-ics]").forEach((button) => {
    button.addEventListener("click", () => openDownloadModal(button.dataset.downloadIcs));
  });
}

function numericalDate({ year, month, day }) {
  const number = (value) => /^\d+$/.test(value.trim()) ? Number(value) : NaN;
  return { year: number(year), month: number(month), day: number(day) };
}

function resolveJulianInput({ year, month, day }, reverse = false) {
  if ([year, month, day].some((value) => !value.trim())) return { error: "julianMissing" };
  const fields = { year, month, day };
  const date = numericalDate(fields);
  if (!Object.values(date).every(Number.isInteger)
    || date.month < 1 || date.month > 12 || date.day < 1 || date.day > 31) {
    return { error: "julianInvalid" };
  }
  if (!isInJulianInputRange(date)) return { error: "julianRange" };
  const solar = julianToGregorian(date);
  if (!solar) return { error: "julianInvalid" };
  if (!isSupportedBirthdaySolar(solar)) return { solar, error: "unsupportedYear" };
  if (reverse && (solar.year < 1900 || solar.year > REVERSE_MAX_YEAR)) {
    return { solar, error: "reverseUnsupportedYear" };
  }
  return { solar };
}

function updateJulianControls(form, controls, julian, reverse) {
  const fields = Object.fromEntries(new FormData(form));
  controls.hidden = !julian && !isInJulianInputRange(numericalDate(fields));
  if (!julian) return;
  const { solar, error } = resolveJulianInput(fields, reverse);
  const equivalent = controls.querySelector(".julian-equivalent");
  equivalent.hidden = !solar;
  const date = equivalent.querySelector("time");
  const iso = formatIsoDate(solar);
  if (date.getAttribute("datetime") !== iso) {
    date.setAttribute("datetime", iso);
    date.textContent = formatSolar(solar, state.lang, false);
  }
  const message = error ? t(error) : state.error && solar ? t(state.error) : "";
  const formError = form.querySelector("#formError");
  if (formError.textContent !== message) formError.textContent = message;
}

function updateDateFieldChecks(form) {
  const { year, month, day, isLeapMonth, reverseIsLeapMonth } = form.elements;
  const value = (field) => field.value.trim();
  const inRange = (field) => /^\d+$/.test(value(field))
    && Number(value(field)) >= Number(field.dataset.min)
    && Number(value(field)) <= Number(field.dataset.max);

  const julian = Boolean(form.querySelector(".field-grid-julian"));
  const validYear = inRange(year) && (!julian || Number(value(year)) <= 1923);
  const validMonth = inRange(month);
  let validDay = inRange(day);
  if (julian) {
    validDay = validDay && validMonth && validYear
      && Boolean(julianToGregorian({ year: Number(value(year)), month: Number(value(month)), day: Number(value(day)) }));
  } else if (validDay && validMonth && (validYear || !value(year))) {
    const date = [Number(value(year) || new Date().getFullYear()), Number(value(month)), Number(value(day))];
    const leapMonth = isLeapMonth ?? reverseIsLeapMonth;
    const [dateYear, dateMonth, dateDay] = date;
    const solar = leapMonth
      ? lunarToSolar(...date, leapMonth.value === "true")
      : { year: dateYear, month: dateMonth, day: dateDay };
    validDay = Boolean(solar && (state.reverseUnlocked && state.searchMode === "reverse"
      ? isGregorianDate(solar.year, solar.month, solar.day)
      : isSupportedBirthdaySolar(solar)));
  }

  year.toggleAttribute("data-valid", validYear);
  month.toggleAttribute("data-valid", validMonth);
  day.toggleAttribute("data-valid", validDay);
}

function syncFieldsFromForm(formElement) {
  const form = new FormData(formElement);
  if (state.reverseUnlocked && state.searchMode === "reverse") {
    state.reverseFields = {
      year: String(form.get("year") || "").trim(),
      month: String(form.get("month") || "").trim(),
      day: String(form.get("day") || "").trim(),
      isLeapMonth: form.get("reverseIsLeapMonth") || state.reverseFields.isLeapMonth || "false"
    };
    return;
  }
  state.fields = {
    year: String(form.get("year") || "").trim(),
    month: String(form.get("month") || "").trim(),
    day: String(form.get("day") || "").trim(),
    isLeapMonth: form.get("isLeapMonth") || state.fields.isLeapMonth || "false"
  };
}

function submit() {
  if (state.reverseUnlocked && state.searchMode === "reverse") {
    submitReverse();
    return;
  }
  const year = Number(state.fields.year || new Date().getFullYear());
  const month = Number(state.fields.month);
  const day = Number(state.fields.day);
  const isLeapMonth = state.fields.isLeapMonth === "true";
  const julian = state.julian ? resolveJulianInput(state.fields) : null;
  const validation = julian ? julian.error : validateInput(year, month, day, isLeapMonth);
  if (validation) {
    state.error = validation;
    state.result = null;
    render();
    const field = document.getElementById(validation === "unsupportedYear" || (state.julian && !state.fields.year) ? "year" :
      month < 1 || month > 12 ? "month" : "day");
    field.setAttribute("aria-invalid","true");
    field.setAttribute("aria-describedby","formError");
    field.focus();
    return;
  }
  try {
    yearView = "upcoming";
    state.result = calculateMatches({ mode: state.mode, ...(julian?.solar ?? { year, month, day }), isLeapMonth });
    state.fields.year ||= String(year);
    state.error = "";
    state.expanded = false;
    updateUrl(year, month, day, isLeapMonth);
  } catch (error) {
    state.error = Object.hasOwn(translations[state.lang], error.message) ? error.message : "conversionFailure";
    state.result = null;
  }
  render();
  focusSearchResults();
}

function submitReverse() {
  const year = Number(state.reverseFields.year || new Date().getFullYear());
  const month = Number(state.reverseFields.month);
  const day = Number(state.reverseFields.day);
  const isLeapMonth = state.reverseFields.isLeapMonth === "true";
  const julian = state.reverseJulian ? resolveJulianInput(state.reverseFields, true) : null;
  const validation = julian ? julian.error : validateReverseInput(year, month, day, isLeapMonth);
  if (validation) {
    state.error = validation;
    state.reverseResult = null;
    render();
    return;
  }
  try {
    state.reverseResult = calculateReverseMatches({ mode: state.reverseMode, ...(julian?.solar ?? { year, month, day }), isLeapMonth });
    state.reverseFields.year ||= String(year);
    state.error = "";
    state.copyMessage = "";
    state.expanded = false;
  } catch (error) {
    state.error = Object.hasOwn(translations[state.lang], error.message) ? error.message : "conversionFailure";
    state.reverseResult = null;
  }
  render();
  focusSearchResults();
}

function focusSearchResults() {
  const focusAndScroll = () => {
    const results = document.querySelector("#searchResults");
    if (!results) return;
    try {
      results.focus({ preventScroll: true });
    } catch (_error) {
      results.focus();
    }
    results.scrollIntoView?.({ behavior: prefersReducedMotion() ? "instant" : "smooth", block: "start" });
  };

  focusAndScroll();
  if (window.requestAnimationFrame) {
    window.requestAnimationFrame(focusAndScroll);
  } else {
    window.setTimeout(focusAndScroll, 0);
  }
}

function validateInput(year, month, day, isLeapMonth) {
  if (!state.fields.month || !state.fields.day) return "missingFields";
  if (!Number.isFinite(year) || !Number.isFinite(month) || !Number.isFinite(day)) return "missingFields";
  if (!Number.isInteger(year) || year < BIRTHDAY_MIN_YEAR || year > MAX_YEAR) return "unsupportedYear";
  if (!Number.isInteger(month) || month < 1 || month > 12) return state.mode === "solar" ? "invalidGregorian" : "invalidLunar";
  if (!Number.isInteger(day) || day < 1 || day > 30 + (state.mode === "solar" ? 1 : 0)) return "invalidDay";
  if (state.mode === "solar" && !isGregorianDate(year, month, day)) return "invalidGregorian";
  if (state.mode === "solar" && !isSupportedBirthdaySolar({ year, month, day })) return "unsupportedYear";
  if (state.mode === "lunar") {
    const convertedSolar = lunarToSolar(year, month, day, isLeapMonth);
    if (!convertedSolar) return isLeapMonth ? "invalidLeap" : "invalidDay";
    if (!isSupportedBirthdaySolar(convertedSolar)) return "unsupportedYear";
  }
  return "";
}

function validateReverseInput(year, month, day, isLeapMonth) {
  if (!state.reverseFields.month || !state.reverseFields.day) return "missingFields";
  if (!Number.isFinite(year) || !Number.isFinite(month) || !Number.isFinite(day)) return "missingFields";
  if (!Number.isInteger(year) || year < 1900 || year > REVERSE_MAX_YEAR) return "reverseUnsupportedYear";
  if (!Number.isInteger(month) || month < 1 || month > 12) return state.reverseMode === "solar" ? "invalidGregorian" : "invalidLunar";
  if (!Number.isInteger(day) || day < 1 || day > 30 + (state.reverseMode === "solar" ? 1 : 0)) return "invalidDay";
  if (state.reverseMode === "solar" && !isGregorianDate(year, month, day)) return "invalidGregorian";
  if (state.reverseMode === "lunar") {
    const convertedSolar = lunarToSolar(year, month, day, isLeapMonth);
    if (!convertedSolar) return isLeapMonth ? "invalidLeap" : "invalidDay";
  }
  return "";
}

function unlockReverseSearch(value) {
  state.password = String(value);
  if (!isAcceptedPassword(state.password)) {
    state.passwordError = "passwordError";
    render();
    document.querySelector("#passwordInput")?.focus();
    return;
  }
  if (state.passwordAction === "lock") {
    resetInternalSearch();
    render();
    return;
  }
  state.reverseUnlocked = true;
  state.searchMode = "normal";
  state.passwordModalOpen = false;
  state.passwordAction = "unlock";
  state.password = "";
  state.passwordError = "";
  render();
}

function resetInternalSearch() {
  preparedCalendar = null;
  state.reverseUnlocked = false;
  state.passwordModalOpen = false;
  state.password = "";
  state.passwordError = "";
  state.passwordAction = "unlock";
  state.searchMode = "normal";
  state.reverseMode = "solar";
  state.reverseJulian = false;
  state.mode = "solar";
  state.julian = false;
  state.fields = { year: "", month: "", day: "", isLeapMonth: "false" };
  state.reverseFields = { ...todayFields(), isLeapMonth: "false" };
  state.result = null;
  state.reverseResult = null;
  state.error = "";
  state.downloadModalOpen = false;
  state.downloadKind = "normal";
  state.downloadName = "";
  state.downloadStartYear = "";
  state.downloadEndYear = "";
  state.downloadMaxYear = "";
  state.downloadHonorificBirthday = false;
  state.downloadCreating = false;
  state.downloadCreatingCount = 0;
  state.copyMessage = "";
  state.expanded = false;
  localStorage.removeItem(storageKeys.reverseUnlocked);
  localStorage.setItem(storageKeys.mode, state.mode);
  history.replaceState(null, "", location.pathname);
}

function resetSearch() {
  preparedCalendar = null;
  state.mode = "solar";
  state.julian = false;
  state.searchMode = "normal";
  state.reverseMode = "solar";
  state.reverseJulian = false;
  state.fields = { year: "", month: "", day: "", isLeapMonth: "false" };
  state.reverseFields = { ...todayFields(), isLeapMonth: "false" };
  state.result = null;
  state.reverseResult = null;
  state.error = "";
  state.password = "";
  state.passwordError = "";
  state.passwordModalOpen = false;
  state.passwordAction = "unlock";
  state.downloadModalOpen = false;
  state.downloadKind = "normal";
  state.downloadName = "";
  state.downloadStartYear = "";
  state.downloadEndYear = "";
  state.downloadMaxYear = "";
  state.downloadHonorificBirthday = false;
  state.downloadCreating = false;
  state.downloadCreatingCount = 0;
  state.copyMessage = "";
  state.expanded = false;
  localStorage.setItem(storageKeys.mode, state.mode);
  history.replaceState(null, "", location.pathname);
}

function switchLanguage(lang, focusPicker = false) {
  const route = parseRoute(location.pathname);
  if (route.lang === lang) return;
  const previousHeader = app.querySelector(".topbar");
  const previousHeight = previousHeader?.getBoundingClientRect().height;
  const previousPicker = app.querySelector(".birthday-term-control")?.cloneNode(true);
  const form = app.querySelector("#birthdayForm");
  if (form) syncFieldsFromForm(form);
  const path = routePath({ ...route, lang });
  const update = () => {
    if (!currentLegalPage()) birthdayQuery = location.search;
    if (path !== location.pathname) history.pushState(null, "", path + location.search + location.hash);
    localStorage.setItem(storageKeys.lang, lang);
    render();
    if (focusPicker) app.querySelector(".language-picker summary")?.focus({ preventScroll: true });
  };
  if (document.startViewTransition && !prefersReducedMotion()) {
    languageTransition?.skipTransition();
    document.documentElement.classList.add("language-crossfade");
    const transition = document.startViewTransition(() => {
      update();
      // The snapshots handle the fade; do not also fade the live content.
      app.querySelector("main")?.classList.remove("motion-page");
    });
    languageTransition = transition;
    transition.finished.catch(() => {}).finally(() => {
      if (languageTransition !== transition) return;
      languageTransition = null;
      document.documentElement.classList.remove("language-crossfade");
    });
  } else {
    update();
    animateLanguageChange(previousHeight, previousPicker);
  }
}

function animateLanguageChange(previousHeight, previousPicker) {
  if (prefersReducedMotion()) return;
  const header = app.querySelector(".topbar");
  if (!header?.animate) return;
  const main = app.querySelector("main");
  if (main) main.style.animationDuration = "220ms";
  const timing = { duration: 220, easing: "cubic-bezier(.4, 0, .2, 1)" };
  const nextHeight = header.getBoundingClientRect().height;
  // Interpolate the measured header height so the form below moves with the
  // Korean-only control. Natural heights accommodate wrapped mobile labels.
  if (previousHeight && previousHeight !== nextHeight) {
    header.animate([{ height: `${previousHeight}px` }, { height: `${nextHeight}px` }], timing);
  }
  app.querySelector(".header-controls")?.animate([{ opacity: .4 }, { opacity: 1 }], timing);
  const picker = app.querySelector(".birthday-term-control");
  if (picker) {
    picker.animate([{ opacity: 0, transform: "translateY(-6px)" },
      { opacity: 1, transform: "translateY(0)" }], timing);
  } else if (previousPicker) {
    // A non-interactive outgoing copy can fade upward without retaining any
    // Korean-only controls in the English accessibility tree or tab order.
    const stack = app.querySelector(".header-controls");
    if (!stack) return;
    previousPicker.classList.add("language-picker-outgoing");
    previousPicker.inert = true;
    previousPicker.setAttribute("aria-hidden", "true");
    previousPicker.querySelectorAll("input").forEach((input) => {
      input.disabled = true;
      input.removeAttribute("name");
    });
    stack.append(previousPicker);
    const animation = previousPicker.animate([{ opacity: 1, transform: "translateY(0)" },
      { opacity: 0, transform: "translateY(-6px)" }], timing);
    animation.onfinish = () => previousPicker.remove();
  }
}

function currentLegalPage() {
  return parseRoute(location.pathname).page;
}

function assetUrl(filename) {
  return parseRoute(location.pathname).basePath + filename;
}

function pageHref(page = "") {
  return routePath({ ...parseRoute(location.pathname), page });
}

function privacyHref() { return pageHref("privacy"); }
function termsHref() { return pageHref("terms"); }
function updatesHref() { return pageHref("updates"); }

function showFeedbackNotice(event) {
  event.preventDefault();
  const dialog = document.createElement("dialog");
  dialog.className = "feedback-notice";
  dialog.setAttribute("aria-label", t("feedbackLink"));
  dialog.setAttribute("aria-describedby", "feedbackJeju feedbackKorean");
  dialog.innerHTML = `
    <p lang="jje" id="feedbackJeju"><strong>제주어</strong> 구글 설문지에선 제주어를 지원ᄒᆞ지 아니ᄒᆞ난 한국어 설문지로 안내ᄒᆞ쿠다.</p>
    <p lang="ko" id="feedbackKorean"><strong>한국어</strong> Google 설문지에서 제주어를 지원하지 않아 한국어 설문지로 안내합니다.</p>
    <a lang="ko" href="${feedbackHref()}" target="_blank" rel="noopener noreferrer">한국어 설문지 열기 ↗</a>
    <button type="button" aria-label="${escapeAttr(t("close"))}">${icon("x")}</button>
  `;
  dialog.querySelector("button").onclick = () => dialog.close();
  dialog.querySelector("a").onclick = () => dialog.close();
  dialog.onclose = () => dialog.remove();
  app.append(dialog);
  dialog.showModal();
}

function feedbackHref() {
  if (state.lang === "ga") return "https://forms.gle/hZVUGkiFMPUTdqHC8";
  return ["ko", "jje"].includes(state.lang) ? "https://forms.gle/xzdA9z1RYmiFkb1L9" : "https://forms.gle/a3MwRuEbXrjJtroo8";
}

function homeHref() {
  return pageHref();
}

function isAcceptedPassword(value) {
  const trimmed = String(value).trim();
  const latin = trimmed.replace(/\s+/g, " ").toLowerCase();
  return latin === "tbvjvkxl" || latin === "super party" || trimmed === "슈퍼파티" || trimmed === "녀ㅔㄷ겜ㄱ쇼";
}

async function copyReverseResults() {
  if (!state.reverseResult) return;
  const text = reverseCopyText(state.reverseResult);
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
  } else {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.append(textarea);
    textarea.select();
    document.execCommand("copy");
    textarea.remove();
  }
  state.copyMessage = "copied";
  render();
}

function calendarRanges() {
  const dates = upcoming(state.result.rows).map(row => row.recurrentSolar.year);
  if (!dates.length) return {};
  const first = dates[0];
  const ranges = {one:[first,first]};
  for (const [key, size] of [["five",5],["ten",10]]) {
    if (first + size - 1 <= MAX_YEAR) ranges[key] = [first, Math.min(first + size - 1, dates.at(-1))];
  }
  ranges.future = [first,dates.at(-1)];
  return ranges;
}

function openDownloadModal(kind) {
  state.downloadKind = kind === "reverse" ? "reverse" : "normal";
  const bounds = getDownloadBounds();
  state.downloadName = "";
  state.downloadStartYear = String(bounds.startYear);
  state.downloadEndYear = String(bounds.maxYear);
  state.preset = "custom";
  if (kind === "normal" && calendarRanges().future) {
    state.preset = "future";
    setDownloadYears(...calendarRanges().future);
  }
  state.downloadMaxYear = String(bounds.maxYear);
  state.downloadHonorificBirthday = isHonorificBirthday();
  state.downloadModalOpen = true;
  render();
  document.querySelector("#downloadNameInput")?.focus();
}

function closeDownloadModal() {
  preparedCalendar = null;
  state.downloadModalOpen = false;
  state.downloadKind = "normal";
  state.downloadName = "";
  state.downloadStartYear = "";
  state.downloadEndYear = "";
  state.downloadMaxYear = "";
  state.downloadHonorificBirthday = false;
  state.downloadCreating = false;
  state.downloadCreatingCount = 0;
}

function startCalendarDownload() {
  const startYear = Number(state.downloadStartYear) || getDownloadBounds().startYear;
  const endYear = Number(state.downloadEndYear) || getDownloadBounds().maxYear;
  const result = state.downloadKind === "reverse" ? state.reverseResult : state.result;
  if (!result) return;
  state.downloadCreatingCount = getDownloadEventCount(state.downloadKind, startYear, endYear);
  if (!state.downloadCreatingCount) return;
  preparedCalendar = state.downloadKind === "reverse"
    ? createReverseIcs({ result, lang: state.lang, name: state.downloadName, startYear, endYear })
    : createBirthdayIcs({
        result,
        lang: state.lang,
        name: state.downloadName,
        birthdayTerm: state.downloadHonorificBirthday ? "honorific" : "birthday",
        startYear,
        endYear
      });
  state.downloadCreating = true;
  render();
  app.querySelector("[data-confirm-download]").focus();
}

function downloadCalendar() {
  const calendar = preparedCalendar;
  if (!calendar) return;
  closeDownloadModal();
  downloadTextFile(calendar.content, calendar.filename);
  render();
  const trigger = app.querySelector("[data-download-ics]");
  trigger?.focus({preventScroll:true});
  trigger?.closest(".section-heading-with-action")?.insertAdjacentHTML("afterend",
    `<details class="import-help"><summary>${ui("import")}</summary><p>${ui("hints")}</p></details>`);
}

function bindDownloadRangeInput(selector) {
  const input = document.querySelector(selector);
  if (!input) return;
  input.addEventListener("input", () => {
    const preset = document.querySelector("#preset");
    if (preset) preset.value = state.preset = "custom";
    const startInput = document.querySelector("[data-download-start-year]");
    const endInput = document.querySelector("[data-download-end-year]");
    setDownloadYears(startInput?.value || state.downloadStartYear, endInput?.value || state.downloadEndYear);
    if (startInput) startInput.value = state.downloadStartYear;
    if (endInput) endInput.value = state.downloadEndYear;
    updateDownloadRangeDisplay();
  });
}

function setDownloadYears(startValue, endValue) {
  const bounds = getDownloadBounds();
  let startYear = clampYear(Number(startValue), bounds.startYear, bounds.maxYear);
  let endYear = clampYear(Number(endValue), bounds.startYear, bounds.maxYear);
  if (startYear > endYear) {
    if (String(startValue) === state.downloadStartYear) startYear = endYear;
    else endYear = startYear;
  }
  state.downloadStartYear = String(startYear);
  state.downloadEndYear = String(endYear);
}

function updateDownloadRangeDisplay() {
  const bounds = getDownloadBounds();
  const startYear = Number(state.downloadStartYear);
  const endYear = Number(state.downloadEndYear);
  const count = getDownloadEventCount(state.downloadKind, startYear, endYear);
  document.querySelector("#downloadForm [type=submit]").disabled = count === 0;
  document.querySelector("[data-download-start-text]")?.replaceChildren(formatYear(startYear, state.lang));
  document.querySelector("[data-download-end-text]")?.replaceChildren(formatYear(endYear, state.lang));
  document.querySelector("[data-download-count-text]")?.replaceChildren(t("downloadCountValue").replace("{count}", String(count)));
  document.querySelector(".dual-range")?.setAttribute("style", downloadRangeStyle(bounds.startYear, bounds.maxYear, startYear, endYear));
}

function getDownloadBounds(kind = state.downloadKind) {
  const years = getDownloadEventYears(kind);
  if (!years.length) return { startYear: MAX_YEAR, maxYear: MAX_YEAR };
  return { startYear: years[0], maxYear: years.at(-1) };
}

function getDownloadEventYears(kind = state.downloadKind) {
  if (kind === "reverse") {
    return (state.reverseResult?.matches || [])
      .filter((row) => row.solarBirthday)
      .map((row) => row.solarBirthday.year);
  }
  return (state.result?.rows || [])
    .filter((row) => row.recurrentSolar)
    .map((row) => row.recurrentSolar.year);
}

function getDownloadEventCount(kind, startYear, endYear) {
  return getDownloadEventYears(kind).filter((year) => year >= startYear && year <= endYear).length;
}

function downloadRangeStyle(minYear, maxYear, startYear, endYear) {
  const span = Math.max(maxYear - minYear, 1);
  const startPercent = ((startYear - minYear) / span) * 100;
  const endPercent = ((endYear - minYear) / span) * 100;
  return `--range-start: ${startPercent}%; --range-end: ${endPercent}%;`;
}

function clampYear(year, minYear, maxYear) {
  if (!Number.isFinite(year)) return minYear;
  return Math.min(maxYear, Math.max(minYear, Math.round(year)));
}

function reverseCopyText(result) {
  const exactDates = result.matches.map((row) => formatIsoDate(row.solarBirthday));
  const missingYears = result.rows.filter((row) => !row.solarBirthday).map((row) => String(row.year));
  return [
    t("reverseCopyHeading"),
    `${t("targetDate")}: ${formatSolar(result.targetDate, state.lang, false)}`,
    `${t("lunarBirthday")}: ${formatLunar(result.targetLunarBirthday, state.lang, false)}`,
    "",
    t("reverseCopyPrompt"),
    "",
    ...exactDates,
    ...(missingYears.length ? ["", `${t("missingReverseDates")}: ${missingYears.join(", ")}`] : [])
  ].join("\n");
}

function updateUrl(year, month, day, isLeapMonth) {
  const params = new URLSearchParams({ calendar: state.julian ? "julian" : state.mode, year: String(year), month: String(month), day: String(day) });
  if (state.mode === "lunar") params.set("leap", String(isLeapMonth));
  history.replaceState(null, "", `${location.pathname}?${params.toString()}`);
}

function restoreFromUrl() {
  const params = new URLSearchParams(location.search);
  const calendar = params.get("calendar");
  if (calendar === "solar" || calendar === "lunar") state.mode = calendar;
  if (calendar === "julian") {
    state.mode = "solar";
    state.julian = true;
  }
  const year = params.get("year");
  const month = params.get("month");
  const day = params.get("day");
  if (year && month && day) {
    state.fields = { year, month, day, isLeapMonth: params.get("leap") === "true" ? "true" : "false" };
    const julian = state.julian ? resolveJulianInput({ year, month, day }) : null;
    if (julian?.error) return;
    try {
      state.result = calculateMatches({
        mode: state.mode,
        ...(julian?.solar ?? { year: Number(year), month: Number(month), day: Number(day) }),
        isLeapMonth: state.fields.isLeapMonth === "true"
      });
    } catch {
      state.result = null;
    }
  }
}

function applyTheme() {
  const resolved = state.theme === "system" ? (media.matches ? "dark" : "light") : state.theme;
  const root = document.documentElement;
  if (root.dataset.theme && root.dataset.theme !== resolved && !prefersReducedMotion()) {
    window.clearTimeout(themeTransitionTimer);
    root.classList.add("theme-changing");
    const canvas = app.querySelector(".app-background");
    if (canvas) {
      const previousBackground = getComputedStyle(canvas).background;
      canvas.querySelector(".theme-canvas-previous")?.remove();
      const previous = document.createElement("div");
      previous.className = "theme-canvas-previous";
      previous.style.background = previousBackground;
      canvas.append(previous);
    }
    themeTransitionTimer = window.setTimeout(() => {
      root.classList.remove("theme-changing");
      app.querySelector(".theme-canvas-previous")?.remove();
    }, 260);
  }
  root.dataset.theme = resolved;
  document.documentElement.dataset.themeMode = state.theme;
  const themeColor = getComputedStyle(document.documentElement).getPropertyValue("--theme-color").trim();
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", themeColor || (resolved === "dark" ? "#151518" : "#fafbfe"));
}

function brandIcon() {
  return `
    <img class="brand-image" src="${assetUrl("logo.png")}" alt="" aria-hidden="true" />
  `;
}

function icon(name) {
  const paths = {
    sparkle: '<path d="M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8L12 2z"/><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15z"/>',
    chevronDown: '<path d="m6 9 6 6 6-6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
    calendarPlus: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/><path d="M12 14v5M9.5 16.5h5"/>',
    calendarStar: '<rect x="3" y="5" width="16" height="16" rx="2"/><path d="M15 3v4M7 3v4M3 10h16"/><path d="M18.4 13.4l.9 1.8 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3.9-1.8z"/>',
    cake: '<path d="M7 21h10"/><path d="M6 17h12v4H6z"/><path d="M8 13h8a3 3 0 0 1 3 3v1H5v-1a3 3 0 0 1 3-3z"/><path d="M12 3v5"/><path d="M10.5 6.5L12 8l1.5-1.5"/>',
    clock: '<circle cx="12" cy="12" r="8"/><path d="M12 8v5l3 2"/><path d="M4 4l2.2 2.2M20 4l-2.2 2.2"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    book: '<path d="M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1Zm0 0v14"/>',
    moon: '<path d="M19.7 14.9A7.6 7.6 0 0 1 9.1 4.3a8 8 0 1 0 10.6 10.6z"/>',
    monitor: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
    reset: '<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v6h6"/>',
    download: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    x: '<path d="M18 6L6 18M6 6l12 12"/>',
    celebration: '<path d="M4 20l5-16 11 11L4 20z"/><path d="M13 5l2-2M17 9l3-3M14 13l4 4"/>'
  };
  return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`;
}

function escapeAttr(value) {
  return String(value).replaceAll('"', "&quot;");
}

function todayFields() {
  const today = new Date();
  return {
    year: String(today.getFullYear()),
    month: String(today.getMonth() + 1),
    day: String(today.getDate())
  };
}
