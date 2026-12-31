import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { calculateMatches } from "./calendar.js";
import { createBirthdayIcs } from "./ics.js";
import { formatSolar } from "./format.js";
import { translations } from "./translations.js";

let dark = false;
const listeners = new Set();
const windowListeners = [];
const originalAddEventListener = window.addEventListener.bind(window);

afterEach(() => {
  for (const [type, callback, options] of windowListeners.splice(0)) {
    window.removeEventListener(type, callback, options);
  }
  vi.restoreAllMocks();
});

function installDom(url = "http://localhost/", languages = ["ko-KR"]) {
  document.body.innerHTML = '<div id="app"></div>';
  history.replaceState(null, "", url);
  localStorage.clear();
  sessionStorage.clear();
  dark = false;
  listeners.clear();
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: vi.fn().mockImplementation(() => ({
      get matches() {
        return dark;
      },
      media: "(prefers-color-scheme: dark)",
      addEventListener: (_event, listener) => listeners.add(listener),
      removeEventListener: (_event, listener) => listeners.delete(listener)
    }))
  });
  Object.defineProperty(window.navigator, "languages", {
    configurable: true,
    value: languages
  });
  Object.defineProperty(window.navigator, "language", {
    configurable: true,
    value: languages[0] || ""
  });
  window.scrollBy = vi.fn();
  window.scrollTo = vi.fn();
  window.HTMLElement.prototype.scrollIntoView = vi.fn();
  globalThis.Blob = class {
    constructor(parts, options = {}) {
      this.parts = parts;
      this.type = options.type || "";
    }

    async text() {
      return this.parts.join("");
    }
  };
  URL.createObjectURL = vi.fn();
  URL.revokeObjectURL = vi.fn();
}

async function loadApp() {
  vi.resetModules();
  await import("./main.js");
}

beforeEach(() => {
  vi.resetModules();
  vi.spyOn(window, "addEventListener").mockImplementation((type, callback, options) => {
    windowListeners.push([type, callback, options]);
    originalAddEventListener(type, callback, options);
  });
  installDom();
});

describe("Julian birthday entry", () => {
  const enter = (year, month, day) => {
    for (const [field, value] of Object.entries({ year, month, day })) {
      const input = document.getElementById(field);
      input.value = String(value);
      input.dispatchEvent(new Event("input", { bubbles: true }));
    }
  };
  const toggle = () => document.querySelector(".julian-switch").click();
  const submit = () => document.querySelector("#birthdayForm button[type=submit]").click();
  const isOffered = () => !document.querySelector(".julian-controls").hidden;
  const equivalent = () => document.querySelector(".julian-equivalent time").dateTime;

  it("offers Julian input at both boundaries and only inside the historical range", async () => {
    installDom("http://localhost/en/");
    await loadApp();
    expect(isOffered()).toBe(false);
    expect(document.querySelector("#solarDatePicker").min).toBe("1582-10-15");

    for (const [year, month, day, offered] of [
      [1582, 10, 4, false], [1582, 10, 5, true], [1582, 10, 14, true],
      [1923, 2, 15, true], [1923, 2, 16, false], [2026, 2, 15, false]
    ]) {
      enter(year, month, day);
      expect(isOffered()).toBe(offered);
    }

    enter(1582, 10, 5);
    submit();
    expect(document.querySelector("#formError").textContent).toBe(translations.en.unsupportedYear);
    toggle();
    expect(equivalent()).toBe("1582-10-15");
    submit();
    expect(document.querySelector("#searchResults")).toBeTruthy();

    enter(1923, 2, 15);
    expect(equivalent()).toBe("1923-02-28");
    enter(1923, 2, 16);
    expect(document.querySelector(".julian-equivalent").hidden).toBe(true);
    expect(document.querySelector("#formError").textContent).toBe(translations.en.julianRange);
    expect(isOffered()).toBe(true);
    toggle();
    expect(document.querySelector("#day").value).toBe("16");
    expect(document.querySelector("#formError").textContent).toBe("");
    expect(isOffered()).toBe(false);
  });

  it.each([1700, 1800, 1900])("reinterprets %s leap day only after opting in", async (year) => {
    installDom("http://localhost/en/");
    await loadApp();
    enter(year, "02", 29);
    expect(isOffered()).toBe(true);
    expect(document.querySelector("#day").hasAttribute("data-valid")).toBe(false);
    toggle();
    expect(document.querySelector("#month").value).toBe("02");
    expect(document.querySelector("#day").hasAttribute("data-valid")).toBe(true);
    expect(document.activeElement.id).toBe("birthdayFormTitle");
    toggle();
    expect(document.querySelector("#month").value).toBe("02");
    expect(document.querySelector("#day").value).toBe("29");
    expect(document.querySelector("#day").hasAttribute("data-valid")).toBe(false);
    expect(document.querySelector("#formError").textContent).toBe(translations.en.invalidGregorian);
  });

  it("keeps Julian input and localizes the preview, help and errors in every language", async () => {
    installDom("http://localhost/en/");
    await loadApp();
    enter(1895, 12, 25);
    toggle();

    for (const lang of ["ga", "jje", "ko", "en"]) {
      document.querySelector(`[data-lang="${lang}"]`).click();
      const copy = translations[lang];
      expect(document.querySelector("#birthdayFormTitle").textContent).toBe(copy.julianHeading);
      expect(document.querySelector(".julian-switch").textContent).toBe(copy.enterGregorian);
      expect(document.querySelector(".julian-equivalent span").textContent).toBe(copy.gregorianEquivalent);
      expect(document.querySelector(".julian-equivalent time").textContent)
        .toBe(formatSolar({ year: 1896, month: 1, day: 6 }, lang, false));
      const summary = document.querySelector(".julian-help summary");
      expect(summary.getAttribute("aria-label")).toBe(copy.julianHelpLabel);
      summary.click();
      expect(summary.parentElement.open).toBe(true);
      expect(document.querySelector("#julianHelpText").textContent).toBe(copy.julianHelp);
      summary.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
      expect(summary.parentElement.open).toBe(false);

      enter(1895, 2, 29);
      expect(document.querySelector("#formError").textContent).toBe(copy.julianInvalid);
      enter("", 12, 25);
      expect(document.querySelector("#formError").textContent).toBe(copy.julianMissing);
      enter(1923, 2, 16);
      expect(document.querySelector("#formError").textContent).toBe(copy.julianRange);
      enter(1895, 12, 25);
    }
  });

  it("applies the existing reverse search limits to the converted solar year", async () => {
    installDom("http://localhost/en/");
    await loadApp();
    document.querySelector(".secret-period").click();
    document.querySelector("#passwordInput").value = "Super Party";
    document.querySelector("#passwordForm").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    document.querySelector('input[name="searchMode"][value="reverse"]').click();
    enter(1899, 12, 19);
    toggle();
    expect(equivalent()).toBe("1899-12-31");
    expect(document.querySelector("#formError").textContent).toBe(translations.en.reverseUnsupportedYear);
    submit();
    expect(document.querySelector("#searchResults")).toBeNull();
    enter(1899, 12, 20);
    expect(equivalent()).toBe("1900-01-01");
    submit();
    expect(document.querySelector("#searchResults").textContent).toContain("January 1, 1900");
  });

  it("restores an explicit Julian result and exports the same events as its Gregorian equivalent", async () => {
    installDom("http://localhost/en/?calendar=julian&year=1895&month=12&day=25");
    await loadApp();
    expect(equivalent()).toBe("1896-01-06");
    expect(document.querySelector("#year").value).toBe("1895");
    expect(document.querySelector("#searchResults").textContent).toContain("January 6, 1896");
    submit();
    expect(new URLSearchParams(location.search).get("calendar")).toBe("julian");

    vi.useFakeTimers();
    try {
      vi.spyOn(window.HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
      const createObjectURL = vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:julian");
      document.querySelector('[data-download-ics="normal"]').click();
      expect(document.querySelector("#downloadStartYear").min).toBe("1896");
      document.querySelector("#downloadStartYear").value = "1896";
      document.querySelector("#downloadEndYear").value = "1898";
      document.querySelector("#downloadForm").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
      document.querySelector("[data-confirm-download]").click();
      const content = await createObjectURL.mock.calls[0][0].text();
      const expected = createBirthdayIcs({
        result: calculateMatches({ mode: "solar", year: 1896, month: 1, day: 6 }),
        startYear: 1896,
        endYear: 1898
      }).content;
      expect(content.replace(/^DTSTAMP:.*$/gm, "")).toBe(expected.replace(/^DTSTAMP:.*$/gm, ""));
    } finally {
      vi.useRealTimers();
    }
  });
});

describe("Super Saengil interface", () => {
  it("opens English at /en/ when the browser prefers English", async () => {
    installDom("http://localhost/", ["en-US"]);
    await loadApp();

    expect(location.pathname).toBe("/en/");
    expect(document.documentElement.lang).toBe("en");
    expect(document.body.textContent).toContain("Check dates");
  });

  it("opens Irish from its direct URL and shows it as selected", async () => {
    installDom("http://localhost/supersaengil/ga/?calendar=solar&year=1988&month=8&day=18", ["en-US"]);
    await loadApp();

    expect(location.pathname).toBe("/supersaengil/ga/");
    expect(document.documentElement.lang).toBe("ga");
    expect(document.body.textContent).toContain("Seiceáil na dátaí");
    expect(document.body.textContent).toContain("18 Lúnasa 1988");
    expect(document.querySelector('a[href="/supersaengil/ga/holidays/"]')).not.toBeNull();
    expect(document.querySelector('[data-lang="ga"]').getAttribute("aria-pressed")).toBe("true");
    expect(document.querySelector("[data-lang-select]").value).toBe("ga");
    expect(localStorage.getItem("super-saengil-language")).toBeNull();
    expect(document.querySelector('meta[name="robots"]').content).toBe("noindex");

    document.querySelector('[data-lang="en"]').click();
    expect(location.pathname).toBe("/supersaengil/en/");
    expect(document.querySelector('meta[name="robots"]')).toBeNull();
  });

  it("does not automatically select Irish at the bare URL", async () => {
    installDom("http://localhost/supersaengil/", ["ga-IE", "en-US"]);
    await loadApp();

    expect(location.pathname).toBe("/supersaengil/en/");
    expect(document.querySelector('link[hreflang="ga"]')).toBeNull();
  });

  it.each(["desktop", "mobile"])("switches to Gaeilge from the %s language picker", async (picker) => {
    installDom("http://localhost/supersaengil/en/holidays/");
    await loadApp();

    const button = document.querySelector('[data-lang="ga"]');
    const select = document.querySelector("[data-lang-select]");
    expect(button.textContent.trim()).toBe("Gaeilge");
    expect(select.querySelector('option[value="ga"]').label).toBe("Gaeilge");
    if (picker === "desktop") {
      const dropdown = button.closest("details");
      dropdown.open = true;
      dropdown.querySelector("summary").dispatchEvent(new FocusEvent("focusout", { bubbles: true }));
      expect(dropdown.open).toBe(true);
      button.click();
    } else {
      select.value = "ga";
      select.dispatchEvent(new Event("change"));
    }

    expect(location.pathname).toBe("/supersaengil/ga/holidays/");
    expect(document.documentElement.lang).toBe("ga");
    expect(localStorage.getItem("super-saengil-language")).toBe("ga");

    history.replaceState(null, "", "/supersaengil/");
    await loadApp();
    expect(location.pathname).toBe("/supersaengil/ga/");
  });

  it("dismisses the desktop language picker when pressing outside it", async () => {
    await loadApp();

    const dropdown = document.querySelector(".language-picker");
    dropdown.open = true;
    document.querySelector("main").dispatchEvent(new Event("pointerdown", { bubbles: true }));

    expect(dropdown.open).toBe(false);
  });

  it("uses the first supported browser language", async () => {
    installDom("http://localhost/", ["en-US", "ko-KR"]);
    await loadApp();

    expect(location.pathname).toBe("/en/");
    expect(document.documentElement.lang).toBe("en");
    expect(document.body.textContent).toContain("Check dates");
  });

  it("defaults to Korean when browser languages do not include Korean or English", async () => {
    installDom("http://localhost/", ["ja-JP", "fr-FR"]);
    await loadApp();

    expect(document.documentElement.lang).toBe("ko");
    expect(document.body.textContent).toContain("확인하기");
  });

  it("restores a saved English preference at the bare home URL", async () => {
    installDom("http://localhost/", ["ko-KR"]);
    localStorage.setItem("super-saengil-language", "en");
    await loadApp();

    expect(document.documentElement.lang).toBe("en");
    expect(document.body.textContent).toContain("Check dates");
  });

  it("preserves the deployment base, query and hash when choosing English", async () => {
    const suffix = "?calendar=solar&year=1988&month=8&day=18#results";
    installDom(`http://localhost/supersaengil/${suffix}`, ["fr-FR", "en-US"]);
    await loadApp();
    expect(location.pathname + location.search + location.hash).toBe(`/supersaengil/en/${suffix}`);
    expect(document.documentElement.lang).toBe("en");
    expect(document.querySelector("#year").value).toBe("1988");
  });

  it("switches languages and persists the choice", async () => {
    await loadApp();
    expect(document.body.textContent).toContain("화면 · Appearance");
    document.querySelector('[data-lang="en"]').click();
    expect(document.documentElement.lang).toBe("en");
    expect(localStorage.getItem("super-saengil-language")).toBe("en");
    expect(document.body.textContent).toContain("Check dates");
    expect(document.body.textContent).toContain("Appearance · 화면");
  });

  it("selects Jeju, dismisses the floating notice across visits, and shows it to new visitors", async () => {
    await loadApp();
    document.querySelector('[data-lang="jje"]').click();
    expect(location.pathname).toBe("/jje/");
    expect(document.documentElement.lang).toBe("jje");
    expect(localStorage.getItem("super-saengil-language")).toBe("jje");
    expect(document.querySelector("[data-lang-select]").value).toBe("jje");
    expect([...document.querySelectorAll(".font-notice p")].map((line) => line.lang)).toEqual(["ko", "jje"]);
    expect(document.querySelector(".topbar .font-notice")).toBeNull();
    expect(document.querySelector(".page > .font-notice")).not.toBeNull();
    document.querySelector('[data-appearance="dark"]').click();
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(document.querySelector(".font-notice")).not.toBeNull();
    document.querySelector("[data-dismiss-font-notice]").click();
    expect(document.activeElement).toBe(document.querySelector(".language-picker summary"));
    expect(document.querySelector(".font-notice")).toBeNull();
    document.querySelector('[data-lang="en"]').click();
    document.querySelector('[data-lang="jje"]').click();
    expect(document.querySelector(".font-notice")).toBeNull();

    // A new page/module and session retain the local dismissal preference.
    sessionStorage.clear();
    history.replaceState(null, "", "/jje/terms/");
    await loadApp();
    expect(document.querySelector(".font-notice")).toBeNull();

    installDom("http://localhost/jje/terms/");
    await loadApp();
    expect(document.documentElement.lang).toBe("jje");
    expect(document.querySelector(".font-notice")).not.toBeNull();
    expect(document.querySelector("h1").textContent).toBe(translations.jje.termsTitle);
  });

  it("lets users clear the notice temporarily without saving a dismissal", async () => {
    installDom("http://localhost/jje/");
    await loadApp();
    document.querySelector("main").dispatchEvent(new Event("pointerdown", { bubbles: true }));
    expect(document.querySelector(".font-notice")).toBeNull();
    await loadApp();
    expect(document.querySelector(".font-notice")).not.toBeNull();
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    expect(document.querySelector(".font-notice")).toBeNull();
    expect(localStorage.getItem("super-saengil-jeju-font-notice-dismissed")).toBeNull();
  });

  it("selects Jeju from a saved preference on the bare homepage", async () => {
    localStorage.setItem("super-saengil-language", "jje");
    await loadApp();
    expect(location.pathname).toBe("/jje/");
    expect(document.documentElement.lang).toBe("jje");
  });

  it("localizes the informational section without mixing languages", async () => {
    await loadApp();
    const info = () => document.querySelector(".info-section").textContent;

    expect(info()).toContain("음력 생일을 내 캘린더로.");
    expect(info()).toContain("음력 생일 확인하기");
    expect(info()).not.toContain("From the lunar calendar to yours.");
    expect(info()).not.toContain("What's a Super Birthday?");

    document.querySelector('[data-lang="en"]').click();
    expect(info()).toContain("From the lunar calendar to yours.");
    expect(info()).toContain("Find lunar birthdays");
    expect(info()).not.toContain("음력 생일을 내 캘린더로.");
    expect(info()).not.toContain("음력 생일 확인하기");
  });

  it("shows a localized Terms link in the homepage footer", async () => {
    await loadApp();
    const link = [...document.querySelectorAll(".site-footer a")].find((footerLink) => footerLink.textContent.includes("이용약관"));

    expect(link).toBeTruthy();
    expect(link.textContent).toBe("이용약관");
    expect(link.getAttribute("href")).toBe("/terms/");

    document.querySelector('[data-lang="en"]').click();
    const englishLink = [...document.querySelectorAll(".site-footer a")].find((footerLink) => footerLink.textContent.includes("Terms"));
    expect(englishLink).toBeTruthy();
    expect(englishLink.textContent).toBe("Terms of Use");
  });

  it("shows a localized Update Log link in the homepage footer", async () => {
    await loadApp();
    const link = [...document.querySelectorAll(".site-footer a")].find((footerLink) => footerLink.textContent.includes("업데이트"));

    expect(link).toBeTruthy();
    expect(link.textContent).toBe("업데이트 로그");
    expect(link.getAttribute("href")).toBe("/updates/");

    document.querySelector('[data-lang="en"]').click();
    const englishLink = [...document.querySelectorAll(".site-footer a")].find((footerLink) => footerLink.textContent.includes("Update"));
    expect(englishLink).toBeTruthy();
    expect(englishLink.textContent).toBe("Update Log");
  });

  it("explains the Korean feedback form in Jeju and Korean after font notice dismissal", async () => {
    await loadApp();
    document.querySelector('[data-lang="jje"]').click();
    document.querySelector("[data-dismiss-font-notice]").click();
    window.HTMLDialogElement.prototype.showModal = function () { this.open = true; };
    const click = new window.MouseEvent("click", { cancelable: true });
    document.querySelector("[data-feedback]").dispatchEvent(click);
    expect(click.defaultPrevented).toBe(true);
    const notice = document.querySelector(".feedback-notice[open]");
    expect([...notice.querySelectorAll("p")].map(p => p.lang)).toEqual(["jje", "ko"]);
    expect(notice.querySelector("a").href).toBe("https://forms.gle/xzdA9z1RYmiFkb1L9");
  });

  it("shows a localized external feedback link in the homepage footer", async () => {
    await loadApp();
    const link = [...document.querySelectorAll(".site-footer a")].find((footerLink) => footerLink.textContent.includes("피드백"));

    expect(link).toBeTruthy();
    expect(link.textContent).toBe("피드백");
    expect(link.getAttribute("href")).toBe("https://forms.gle/xzdA9z1RYmiFkb1L9");
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.getAttribute("rel")).toBe("noopener noreferrer");

    document.querySelector('[data-lang="en"]').click();
    const englishLink = [...document.querySelectorAll(".site-footer a")].find((footerLink) => footerLink.textContent.includes("Feedback"));
    expect(englishLink).toBeTruthy();
    expect(englishLink.textContent).toBe("Feedback");
    expect(englishLink.getAttribute("href")).toBe("https://forms.gle/a3MwRuEbXrjJtroo8");

    document.querySelector('[data-lang="ga"]').click();
    expect(document.querySelector(".site-footer [data-feedback]").href).toBe("https://forms.gle/hZVUGkiFMPUTdqHC8");
  });

  it("renders the Terms page directly and switches languages there", async () => {
    installDom("http://localhost/terms/");
    await loadApp();

    expect(document.querySelector("#legalTitle").textContent).toBe("이용약관");
    expect(document.body.textContent).toContain("최종 업데이트: 2026년 8월 18일");
    expect(document.body.textContent).toContain("10. 준거법");
    expect(document.body.textContent).not.toContain("Terms of Use");
    expect(document.querySelector(".back-link").textContent).toContain("슈퍼생일로 돌아가기");
    expect(document.querySelector('.legal-body a[href="/privacy/"]').textContent).toBe("개인정보 처리방침");
    expect(document.title).toBe("이용약관 · 슈퍼생일");

    document.querySelector('[data-lang="en"]').click();
    expect(document.querySelector("#legalTitle").textContent).toBe("Terms of Use");
    expect(document.body.textContent).toContain("Last updated: August 18, 2026");
    expect(document.body.textContent).toContain("10. Governing Law");
    expect(document.body.textContent).not.toContain("10. 준거법");
    expect(document.querySelector(".back-link").textContent).toContain("Back to Super Saengil");
    expect(document.querySelector('.legal-body a[href="/en/privacy/"]').textContent).toBe("Privacy Policy");
    expect(document.title).toBe("Terms of Use · Super Saengil");
  });

  it("renders the Update Log page directly and switches languages there", async () => {
    installDom("http://localhost/updates/");
    await loadApp();

    expect(document.querySelector("#legalTitle").textContent).toBe("업데이트 로그");
    expect(document.body.textContent).toContain(translations.ko.updatesUpdated);
    expect(document.body.textContent).toContain("v0.9.1");
    expect(document.body.textContent).toContain("2026년 8월 26일");
    expect(document.body.textContent).toContain("v0.9");
    expect(document.body.textContent).toContain("휴대전화와 태블릿에 맞게 화면을 최적화해 다양한 화면 크기에서 슈퍼생일을 더 편하게 이용할 수 있도록 했습니다.");
    expect(document.body.textContent).not.toContain("Update Log");
    expect(document.querySelector(".back-link").getAttribute("href")).toBe("/");
    expect(document.querySelector(".brand-image").getAttribute("src")).toBe("/logo.png");
    expect(document.title).toBe("업데이트 로그 · 슈퍼생일");

    document.querySelector('[data-lang="en"]').click();
    expect(document.querySelector("#legalTitle").textContent).toBe("Update Log");
    expect(document.body.textContent).toContain(translations.en.updatesUpdated);
    expect(document.body.textContent).toContain("v0.9.1");
    expect(document.body.textContent).toContain("August 26, 2026");
    expect(document.body.textContent).toContain("Optimized the interface for phones and tablets, making Super Saengil more accessible across different screen sizes.");
    expect(document.body.textContent).not.toContain("업데이트 로그");
    expect(document.title).toBe("Update Log · Super Saengil");
  });

  it("renders the History page directly with inline citation links but no homepage link", async () => {
    installDom("http://localhost/history/");
    await loadApp();

    expect(document.querySelector("#legalTitle").textContent).toBe("역사");
    expect(document.body.textContent).toContain("중국에서는 적어도 기원전 1300년경부터");
    expect(document.body.textContent).toContain("“슈퍼생일,” 또는 “Super Birthday”");
    expect(document.title).toBe("역사 · 슈퍼생일");
    expect(document.querySelector(".back-link").getAttribute("href")).toBe("/");
    expect(document.querySelector('.legal-body a[href="https://contents.history.go.kr/mobile/nh/view.do?levelId=nh_027_0020_0020_0050_0010"]').textContent).toBe("한양, 오늘날의 서울");
    expect(document.querySelector('.legal-body a[href="https://aa.usno.navy.mil/faq/leap_years"]').textContent).toBe("400으로 나누어떨어질 때만");
    expect(document.body.textContent).not.toContain("[1]");
    const historyNavLink = document.querySelector(".utility-nav a:last-child");
    expect(historyNavLink).toBeTruthy();
    expect(historyNavLink.textContent).toBe("역사");
    expect(historyNavLink.getAttribute("href")).toBe("/history/");

    document.querySelector('[data-lang="en"]').click();
    expect(document.querySelector("#legalTitle").textContent).toBe("History");
    expect(document.body.textContent).toContain("People in China have used lunar calendars");
    expect(document.body.textContent).toContain("A “super saengil”");
    expect(document.querySelector('.legal-body a[href="https://contents.history.go.kr/mobile/nh/view.do?levelId=nh_027_0020_0020_0050_0010"]').textContent).toBe("Hanyang, modern-day Seoul");
    expect(document.querySelector('.legal-body a[href="https://aa.usno.navy.mil/faq/leap_years"]').textContent).toBe("divisible by 400");
    expect(document.querySelector(".utility-nav a:last-child").textContent).toBe("History");

    installDom("http://localhost/");
    await loadApp();
    const homeHistoryNavLink = document.querySelector(".utility-nav a:last-child");
    expect(homeHistoryNavLink).toBeTruthy();
    expect(homeHistoryNavLink.textContent).toBe("역사");
    expect(homeHistoryNavLink.getAttribute("href")).toBe("/history/");
    document.querySelector('[data-lang="en"]').click();
    expect(document.querySelector(".utility-nav a:last-child").textContent).toBe("History");
  });

  it("searches immediately after picking a solar birthday and hides the picker on the lunar tab", async () => {
    installDom("http://localhost/en/");
    await loadApp();
    const picker = document.querySelector("#solarDatePicker");
    picker.showPicker = vi.fn();
    document.querySelector("#year").value = "1988";
    document.querySelector("#month").value = "8";
    document.querySelector("#day").value = "18";
    document.querySelector(".calendar-picker-button").click();
    expect(picker.showPicker).toHaveBeenCalledOnce();
    expect(picker.value).toBe("1988-08-18");
    picker.value = "2000-02-29";
    picker.dispatchEvent(new Event("change"));
    expect(["year", "month", "day"].map((id) => document.getElementById(id).value)).toEqual(["2000", "2", "29"]);
    expect(document.querySelector("#searchResults")).not.toBeNull();
    expect(new URLSearchParams(location.search).get("year")).toBe("2000");
    document.querySelector('[data-lang="ko"]').click();
    expect(document.querySelector(".calendar-picker-button").getAttribute("aria-label")).toBe("달력에서 양력 생일 선택");
    expect(document.querySelector("#day").value).toBe("29");
    document.querySelector('[data-mode="lunar"]').click();
    expect(document.querySelector(".calendar-picker-button")).toBeNull();
    expect(document.querySelector("#solarDatePicker")).toBeNull();
  });

  it.each(["solar", "lunar"])("uses the current year for a %s search with just a month and day", async (mode) => {
    installDom("http://localhost/en/");
    await loadApp();
    document.querySelector(`[data-mode="${mode}"]`).click();
    document.querySelector("#month").value = "1";
    document.querySelector("#day").value = "1";
    document.querySelector("#birthdayForm button[type=submit]").click();
    const currentYear = String(new Date().getFullYear());
    expect(document.querySelector("#searchResults")).not.toBeNull();
    expect(document.querySelector("#year").value).toBe(currentYear);
    expect(new URLSearchParams(location.search).get("year")).toBe(currentYear);
  });

  it("updates green check marks as fields change and rechecks the day against the year", async () => {
    await loadApp();
    const enter = (name, value) => {
      const input = document.getElementById(name);
      input.value = value;
      input.dispatchEvent(new Event("input", { bubbles: true }));
    };
    const valid = (name) => document.getElementById(name).hasAttribute("data-valid");
    expect(valid("year")).toBe(false);
    enter("year", "2024");
    enter("month", "2");
    enter("day", "29");
    expect(["year", "month", "day"].map(valid)).toEqual([true, true, true]);
    enter("year", "2025");
    expect(valid("day")).toBe(false);
    enter("month", "13");
    expect(valid("month")).toBe(false);
    enter("year", "900");
    expect(valid("year")).toBe(false);
  });

  it("offers a visible date field when showPicker is unavailable", async () => {
    await loadApp();
    document.querySelector(".calendar-picker-button").click();
    const picker = document.querySelector("#solarDatePicker");
    expect(picker.classList.contains("visually-hidden")).toBe(false);
    expect(document.activeElement).toBe(picker);
  });

  it("preserves unsubmitted dates across language switches", async () => {
    await loadApp();
    document.querySelector("#year").value = "1990";
    document.querySelector("#month").value = "5";
    document.querySelector("#day").value = "15";
    document.querySelector('[data-lang="en"]').click();
    expect(document.querySelector("#year").value).toBe("1990");
    expect(document.querySelector("#month").value).toBe("5");
    expect(document.querySelector("#day").value).toBe("15");
    expect(document.querySelector(".birthday-term-control")).toBeNull();
    document.querySelector('[data-lang="ko"]').click();
    expect(document.querySelector(".birthday-term-control")).not.toBeNull();
    expect(document.querySelector("#year").value).toBe("1990");
  });

  it("switches theme and persists the choice", async () => {
    await loadApp();
    document.querySelector('[data-appearance="dark"]').click();
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(localStorage.getItem("super-saengil-theme")).toBe("dark");
    expect(document.querySelector(".theme-toggle").style.getPropertyValue("--active-index")).toBe("2");

    document.querySelector('[data-appearance="system"]').click();
    expect(localStorage.getItem("super-saengil-theme")).toBe("system");
    expect(document.querySelector(".theme-toggle").style.getPropertyValue("--active-index")).toBe("0");
  });

  it("lets the Korean version switch birthday wording to honorific copy", async () => {
    await loadApp();

    const birthday = document.querySelector('input[name="birthdayTerm"][value="birthday"]');
    const honorific = document.querySelector('input[name="birthdayTerm"][value="honorific"]');
    expect(birthday).toBeTruthy();
    expect(honorific).toBeTruthy();
    expect(birthday.checked).toBe(true);

    honorific.click();

    expect(localStorage.getItem("super-saengil-birthday-term")).toBe("honorific");
    expect(document.title).toBe("슈퍼생일 · Super Saengil");
    expect(document.querySelector(".brand-title").textContent).toBe("슈퍼생신");
    expect(document.querySelector(".brand small").textContent).toBe("Super Sangshin");
    expect(document.querySelector("#birthdayFormTitle").textContent).toContain("생신 입력");
    expect(document.querySelector(".info-section").textContent).toContain("음력 생신을 내 캘린더로.");
    expect(document.querySelector(".info-section").textContent).toContain("음력 생신 확인하기");
    expect(document.querySelector(".info-section").textContent).not.toContain("슈퍼생일");

    document.querySelector('[data-lang="en"]').click();

    expect(document.querySelector('input[name="birthdayTerm"]')).toBeNull();
    expect(document.title).toBe("Super Saengil · 슈퍼생일");
    expect(document.body.textContent).toContain("Solar Birthday");
    expect(document.body.textContent).toContain("Super Saengil");
  });

  it("keeps Privacy and Terms under the official Korean app name when the honorific skin is selected", async () => {
    installDom("http://localhost/privacy/");
    localStorage.setItem("super-saengil-birthday-term", "honorific");
    await loadApp();

    expect(document.title).toBe("개인정보 처리방침 · 슈퍼생일");
    expect(document.querySelector(".brand-title").textContent).toBe("슈퍼생일");
    expect(document.querySelector(".brand small").textContent).toBe("Super Saengil");
    expect(document.querySelector(".back-link").textContent).toContain("슈퍼생일로 돌아가기");
    expect(document.querySelector(".legal-note").textContent).toContain("슈퍼생일은 앱의 공식 명칭입니다");
    expect(document.querySelector(".legal-note").textContent).toContain("슈퍼생신은 한국어 화면에서 선택할 수 있는 표시 방식");
    expect(document.querySelector(".legal-body").textContent).toContain("슈퍼생일 (Super Saengil)");
    expect(document.querySelector(".legal-body").textContent).not.toContain("Super Sangshin");

    installDom("http://localhost/terms/");
    localStorage.setItem("super-saengil-birthday-term", "honorific");
    await loadApp();

    expect(document.title).toBe("이용약관 · 슈퍼생일");
    expect(document.querySelector(".brand-title").textContent).toBe("슈퍼생일");
    expect(document.querySelector(".legal-note").textContent).toContain("별도의 서비스나 법적 명칭이 아닙니다");
    expect(document.querySelector(".legal-body").textContent).toContain("Super Saengil 웹사이트");
    expect(document.querySelector(".legal-body").textContent).not.toContain("Super Sangshin");
  });

  it("reacts to system theme changes", async () => {
    await loadApp();
    expect(document.documentElement.dataset.theme).toBe("light");
    dark = true;
    listeners.forEach((listener) => listener());
    expect(document.documentElement.dataset.theme).toBe("dark");
  });

  it("resets date input and returns to solar search without changing language or appearance", async () => {
    await loadApp();

    document.querySelector('[data-lang="en"]').click();
    document.querySelector('[data-appearance="dark"]').click();
    document.querySelector('[data-mode="lunar"]').click();
    document.querySelector("#year").value = "1993";
    document.querySelector("#month").value = "3";
    document.querySelector("#day").value = "5";
    document.querySelector("#birthdayForm").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));

    expect(document.body.textContent).toContain("Calculation complete.");
    expect(location.search).not.toBe("");

    document.querySelector("[data-reset-search]").click();

    expect(document.documentElement.lang).toBe("en");
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(localStorage.getItem("super-saengil-language")).toBe("en");
    expect(localStorage.getItem("super-saengil-theme")).toBe("dark");
    expect(localStorage.getItem("super-saengil-mode")).toBe("solar");
    expect(document.querySelector("#birthdayFormTitle").textContent).toBe("Enter a birthday");
    expect(document.querySelector("#year").value).toBe("");
    expect(document.querySelector("#month").value).toBe("");
    expect(document.querySelector("#day").value).toBe("");
    expect(document.querySelector("#searchResults")).toBeNull();
    expect(location.search).toBe("");
  });

  it("links to the localized privacy policy from the footer", async () => {
    await loadApp();
    const privacyLink = [...document.querySelectorAll(".site-footer a")].find((link) => link.textContent.includes("개인정보"));
    expect(privacyLink).toBeTruthy();
    expect(privacyLink.getAttribute("href")).toBe("/privacy/");

    document.querySelector('[data-lang="en"]').click();
    const englishPrivacyLink = [...document.querySelectorAll(".site-footer a")].find((link) => link.textContent.includes("Privacy"));
    expect(englishPrivacyLink).toBeTruthy();
    expect(englishPrivacyLink.getAttribute("href")).toBe("/en/privacy/");
  });

  it("renders the privacy policy route in Korean and returns home", async () => {
    installDom("http://localhost/privacy/index.html");
    await loadApp();

    expect(document.title).toContain("개인정보 처리방침");
    expect(document.body.textContent).toContain("개인정보 처리방침");
    expect(document.body.textContent).toContain("사용자의 기기에서 로컬로 처리됩니다");
    expect(document.body.textContent).toContain("localStorage");
    expect(document.body.textContent).not.toContain("Privacy Policy");
    expect(document.querySelector(".back-link").getAttribute("href")).toBe("/");
    expect(document.querySelector(".brand-image").getAttribute("src")).toBe("/logo.png");
  });

  it("switches the privacy policy language without a separate selector", async () => {
    installDom("http://localhost/privacy/index.html");
    await loadApp();

    document.querySelector('[data-lang="en"]').click();
    expect(document.documentElement.lang).toBe("en");
    expect(document.title).toContain("Privacy Policy");
    expect(document.body.textContent).toContain("Birthday information you enter");
    expect(document.body.textContent).toContain("processed locally on your device");
    expect(document.body.textContent).not.toContain("개인정보 처리방침");
  });

  it("restores URL state and renders results", async () => {
    installDom("http://localhost/?calendar=solar&year=1993&month=3&day=27");
    await loadApp();
    expect(document.body.textContent).toContain("1993년");
    expect(document.body.textContent).toContain("2031년");
  });

  it("switches between upcoming, all and matching years", async () => {
    await loadApp();
    document.querySelector("#year").value = "1993";
    document.querySelector("#month").value = "3";
    document.querySelector("#day").value = "27";
    document.querySelector("#birthdayForm").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    expect(document.querySelectorAll("tbody tr")).toHaveLength(5);
    expect(document.querySelector(".result-year").textContent).toContain(String(new Date().getFullYear()));
    document.querySelector('[data-view="all"]').click();
    expect(document.querySelectorAll("tbody tr")).toHaveLength(136);
    document.querySelector('[data-view="matches"]').click();
    expect(document.querySelector("tbody tr:not(.matched)")).toBeNull();
    document.querySelector('[data-view="upcoming"]').click();
    expect(document.querySelectorAll("tbody tr")).toHaveLength(5);
  });

  it("moves focus down to the search results after submit", async () => {
    await loadApp();
    document.querySelector("#year").value = "1993";
    document.querySelector("#month").value = "3";
    document.querySelector("#day").value = "27";
    document.querySelector("#birthdayForm").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));

    const results = document.querySelector("#searchResults");
    expect(document.activeElement).toBe(results);
    expect(results.getAttribute("tabindex")).toBe("-1");
    expect(window.HTMLElement.prototype.scrollIntoView).toHaveBeenCalledWith({ behavior: "smooth", block: "start" });
  });

  it("shows a labeled calendar download button after normal results", async () => {
    await loadApp();
    document.querySelector('[data-lang="en"]').click();
    document.querySelector("#year").value = "1993";
    document.querySelector("#month").value = "3";
    document.querySelector("#day").value = "27";
    document.querySelector("#birthdayForm").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));

    const button = document.querySelector('[data-download-ics="normal"]');
    expect(button).toBeTruthy();
    expect(button.getAttribute("aria-label")).toBe("Add to Calendar");
    expect(button.textContent.trim()).toBe("Add to Calendar");
    expect(document.querySelector(".section-heading-with-action .download-button")).toBe(button);
    expect(button.innerHTML).toContain("M12 14v5");
  });

  it("downloads localized normal-search ICS text with an optional prompted name", async () => {
    vi.useFakeTimers();
    await loadApp();
    const click = vi.spyOn(window.HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
    const createObjectURL = vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:calendar");
    vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {});

    document.querySelector('[data-lang="en"]').click();
    document.querySelector("#year").value = "1993";
    document.querySelector("#month").value = "3";
    document.querySelector("#day").value = "27";
    document.querySelector("#birthdayForm").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    document.querySelector('[data-download-ics="normal"]').click();

    expect(document.querySelector("#downloadTitle").textContent).toBe("Download calendar file");
    expect(document.querySelector('input[name="downloadBirthdayTerm"]')).toBeNull();
    const preset = document.querySelector("#preset");
    expect(preset.value).toBe("future");
    expect(Number(document.querySelector("#downloadStartYear").value)).toBeGreaterThanOrEqual(new Date().getFullYear());
    for (const [key, span] of [["five", 5], ["ten", 10]]) {
      preset.value = key;
      preset.dispatchEvent(new Event("change"));
      const start = Number(document.querySelector("#downloadStartYear").value);
      expect(Number(document.querySelector("#downloadEndYear").value)).toBe(start + span - 1);
      expect(document.querySelector("[data-download-count-text]").textContent).toBe(`${span} dates`);
    }
    preset.value = "one";
    preset.dispatchEvent(new Event("change"));
    expect(document.querySelector("#downloadStartYear").value).toBe(document.querySelector("#downloadEndYear").value);
    preset.value = "future";
    preset.dispatchEvent(new Event("change"));
    document.querySelector("#downloadStartYear").value = "1993";
    document.querySelector("#downloadStartYear").dispatchEvent(new Event("input"));
    expect(preset.value).toBe("custom");
    expect(document.querySelector("[data-download-end-text]").textContent).toBe("2128");
    expect(document.querySelector("[data-download-count-text]").textContent).toBe("136 dates");
    expect(document.querySelector("#downloadStartYear").getAttribute("min")).toBe("1993");
    expect(document.querySelector("#downloadStartYear").getAttribute("max")).toBe("2128");
    expect(document.querySelector("#downloadEndYear").getAttribute("min")).toBe("1993");
    expect(document.querySelector("#downloadEndYear").getAttribute("max")).toBe("2128");
    document.querySelector("#downloadStartYear").value = "1994";
    document.querySelector("#downloadStartYear").dispatchEvent(new Event("input", { bubbles: true }));
    document.querySelector("#downloadEndYear").value = "1995";
    document.querySelector("#downloadEndYear").dispatchEvent(new Event("input", { bubbles: true }));
    expect(document.querySelector("[data-download-start-text]").textContent).toBe("1994");
    expect(document.querySelector("[data-download-end-text]").textContent).toBe("1995");
    expect(document.querySelector("[data-download-count-text]").textContent).toBe("2 dates");
    document.querySelector("#downloadNameInput").value = "Mina";
    document.querySelector("#downloadForm").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));

    expect(document.body.textContent).toContain("this ICS file includes 2 separate dates");
    expect(document.body.textContent).toContain("each calendar event may need to be changed or deleted manually");
    expect(click).not.toHaveBeenCalled();
    expect(document.querySelector("#downloadCreatingTitle").textContent).toBe("Calendar file ready");
    expect(document.body.textContent).toContain("Your calendar file is ready to download.");
    expect(document.querySelector("[data-confirm-download]").disabled).toBe(false);
    expect(click).not.toHaveBeenCalled();
    document.querySelector("[data-confirm-download]").click();

    const blob = createObjectURL.mock.calls[0][0];
    const content = await blob.text();
    expect(content).toContain("SUMMARY:Mina's Lunar Birthday");
    expect(content).toContain("DESCRIPTION:Original input: March 27\\, 1993");
    expect(content).not.toContain("DTSTART;VALUE=DATE:19930327");
    expect(content).toContain("DTSTART;VALUE=DATE:19940415");
    expect(content).toContain("DTSTART;VALUE=DATE:19950404");
    expect(content).not.toContain("DTSTART;VALUE=DATE:19960422");
    expect(click).toHaveBeenCalled();
    expect(document.querySelector("#downloadForm")).toBeNull();
    vi.useRealTimers();
  });

  it("can cancel before saving the prepared download", async () => {
    vi.useFakeTimers();
    await loadApp();
    const click = vi.spyOn(window.HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
    vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:calendar");
    vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {});

    document.querySelector("#year").value = "1993";
    document.querySelector("#month").value = "3";
    document.querySelector("#day").value = "27";
    document.querySelector("#birthdayForm").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    document.querySelector('[data-download-ics="normal"]').click();
    document.querySelector("#downloadForm").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));

    expect(document.querySelector("#downloadCreatingTitle")).toBeTruthy();
    document.querySelector("[data-close-download]").click();

    expect(document.querySelector("#downloadCreatingTitle")).toBeNull();
    expect(click).not.toHaveBeenCalled();
    vi.useRealTimers();
  });

  it("lets Korean downloads use the honorific birthday term", async () => {
    vi.useFakeTimers();
    await loadApp();
    const createObjectURL = vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:calendar");
    vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {});
    vi.spyOn(window.HTMLAnchorElement.prototype, "click").mockImplementation(() => {});

    document.querySelector("#year").value = "2017";
    document.querySelector("#month").value = "5";
    document.querySelector("#day").value = "1";
    document.querySelector('[data-mode="lunar"]').click();
    document.querySelector("#year").value = "2017";
    document.querySelector("#month").value = "5";
    document.querySelector("#day").value = "1";
    document.querySelector('input[name="isLeapMonth"][value="true"]').click();
    document.querySelector("#birthdayForm").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    document.querySelector('[data-download-ics="normal"]').click();

    const birthday = document.querySelector('input[name="downloadBirthdayTerm"][value="birthday"]');
    const honorific = document.querySelector('input[name="downloadBirthdayTerm"][value="honorific"]');
    expect(birthday).toBeTruthy();
    expect(honorific).toBeTruthy();
    expect(birthday.type).toBe("radio");
    expect(honorific.type).toBe("radio");
    expect(birthday.checked).toBe(true);
    expect(honorific.checked).toBe(false);
    honorific.click();
    expect(birthday.checked).toBe(false);
    expect(honorific.checked).toBe(true);
    document.querySelector("#downloadNameInput").value = "어머니";
    document.querySelector("#downloadForm").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    document.querySelector("[data-confirm-download]").click();

    const content = await createObjectURL.mock.calls[0][0].text();
    expect(content).toContain("SUMMARY:어머니 음력 생신");
    vi.useRealTimers();
  });

  it("keeps birthday fields focused while typing", async () => {
    await loadApp();
    const year = document.querySelector("#year");
    year.focus();
    year.value = "1993";
    year.dispatchEvent(new Event("input", { bubbles: true }));
    expect(document.activeElement).toBe(year);
    expect(year.value).toBe("1993");
    expect(year.type).toBe("text");
  });

  it("hides reverse search until the secret period password is accepted", async () => {
    await loadApp();
    expect(document.querySelector(".search-mode-control")).toBeNull();

    document.querySelector(".secret-period").click();
    expect(document.body.textContent).toContain("비밀번호");

    document.querySelector("#passwordInput").value = "wrong";
    document.querySelector("#passwordForm").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    expect(document.body.textContent).toContain("비밀번호가 올바르지 않습니다.");
    expect(document.querySelector(".search-mode-control")).toBeNull();

    document.querySelector("#passwordInput").value = " Super   Party ";
    document.querySelector("#passwordForm").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    expect(localStorage.getItem("super-saengil-reverse-unlocked")).toBeNull();
    expect(document.querySelector(".search-mode-control").textContent).toContain("역방향 검색");
  });

  it("closes the password dialog without unlocking", async () => {
    await loadApp();
    document.querySelector(".secret-period").click();
    document.querySelector("[data-close-password]").click();

    expect(document.querySelector("#passwordForm")).toBeNull();
    expect(document.querySelector(".search-mode-control")).toBeNull();
  });

  it("persists the reverse-search unlock and renders reverse results", async () => {
    await loadApp();
    document.querySelector(".secret-period").click();
    document.querySelector("#passwordInput").value = "tbvjvkxl";
    document.querySelector("#passwordForm").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));

    document.querySelector('input[name="searchMode"][value="reverse"]').click();
    expect(document.body.textContent).toContain("역방향 검색");
    expect(document.body.textContent).not.toContain("출생 연도");
    expect(document.querySelector(".primary-button").textContent).toContain("확인하기");
    expect(document.querySelector('[data-reverse-mode="solar"]').getAttribute("aria-selected")).toBe("true");

    document.querySelector("#year").value = "2017";
    document.querySelector("#month").value = "6";
    document.querySelector("#day").value = "24";
    document.querySelector("#birthdayForm").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));

    expect(document.body.textContent).toContain("일치하는 해");
    expect(document.body.textContent).toContain("결과 복사");
    expect(document.body.textContent).toContain("2017-06-24");
    expect(document.body.textContent).toContain("음력 생년월일");
    expect(document.body.textContent).toContain("2017년 5월 1일, 윤달");
    expect(document.body.textContent).toContain("해당 음력 구성이 없는 해: 1");
    expect(document.querySelector('[data-download-ics="reverse"]').getAttribute("aria-label")).toBe("캘린더 파일 다운로드");
  });

  it("downloads Korean reverse-search ICS text when Korean is active", async () => {
    vi.useFakeTimers();
    await loadApp();
    const createObjectURL = vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:calendar");
    vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {});
    vi.spyOn(window.HTMLAnchorElement.prototype, "click").mockImplementation(() => {});

    document.querySelector(".secret-period").click();
    document.querySelector("#passwordInput").value = "tbvjvkxl";
    document.querySelector("#passwordForm").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    document.querySelector('input[name="searchMode"][value="reverse"]').click();
    document.querySelector("#year").value = "2017";
    document.querySelector("#month").value = "6";
    document.querySelector("#day").value = "24";
    document.querySelector("#birthdayForm").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    document.querySelector('[data-download-ics="reverse"]').click();
    expect(document.querySelector("#downloadTitle").textContent).toBe("캘린더 파일 다운로드");
    document.querySelector("#downloadForm").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    expect(document.querySelector("#downloadCreatingTitle").textContent).toBe("캘린더 파일 준비 완료");
    expect(document.body.textContent).toContain("캘린더 파일을 다운로드할 수 있습니다.");
    document.querySelector("[data-confirm-download]").click();

    const content = await createObjectURL.mock.calls[0][0].text();
    expect(content).toContain("SUMMARY:역방향 생일 일치");
    expect(content).toContain("대상 날짜: 2017년 6월 24일");
    vi.useRealTimers();
  });

  it("lets reverse search use a lunar target date", async () => {
    await loadApp();
    document.querySelector(".secret-period").click();
    document.querySelector("#passwordInput").value = "tbvjvkxl";
    document.querySelector("#passwordForm").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));

    document.querySelector('input[name="searchMode"][value="reverse"]').click();
    document.querySelector('[data-reverse-mode="lunar"]').click();
    expect(document.querySelector('[data-reverse-mode="lunar"]').getAttribute("aria-selected")).toBe("true");
    expect(document.body.textContent).toContain("윤달인가요?");

    document.querySelector("#year").value = "2017";
    document.querySelector("#month").value = "5";
    document.querySelector("#day").value = "1";
    document.querySelector('input[name="reverseIsLeapMonth"][value="true"]').click();
    document.querySelector("#birthdayForm").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));

    expect(document.body.textContent).toContain("2017-06-24");
    expect(document.body.textContent).toContain("2017년 5월 1일, 윤달");
    expect(document.body.textContent).toContain("해당 음력 구성이 없는 해");
  });

  it("accepts the secret password again to hide reverse search and reset the page", async () => {
    await loadApp();
    document.querySelector(".secret-period").click();
    document.querySelector("#passwordInput").value = "tbvjvkxl";
    document.querySelector("#passwordForm").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));

    document.querySelector('input[name="searchMode"][value="reverse"]').click();
    document.querySelector(".secret-period").click();
    document.querySelector("#passwordInput").value = "tbvjvkxl";
    document.querySelector("#passwordForm").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));

    expect(localStorage.getItem("super-saengil-reverse-unlocked")).toBeNull();
    expect(document.querySelector(".search-mode-control")).toBeNull();
    expect(document.querySelector("#birthdayFormTitle").textContent).toContain("생일 입력");
    expect(location.search).toBe("");
  });

  it("clears stale unlock storage and keeps internal controls hidden by default", async () => {
    localStorage.setItem("super-saengil-reverse-unlocked", "true");
    await loadApp();

    expect(localStorage.getItem("super-saengil-reverse-unlocked")).toBeNull();
    expect(document.querySelector(".search-mode-control")).toBeNull();
  });

  it("unlocks internal controls with one password entry", async () => {
    await loadApp();

    document.querySelector(".secret-period").click();
    document.querySelector("#passwordInput").value = "tbvjvkxl";
    document.querySelector("#passwordForm").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));

    expect(localStorage.getItem("super-saengil-reverse-unlocked")).toBeNull();
    expect(document.querySelector(".search-mode-control").textContent).toContain("역방향 검색");
  });
});

describe('localized routing contract', () => {
  for (const base of ['/', '/supersaengil/']) {
    for (const lang of ['ko', 'en']) {
      for (const page of ['', 'privacy', 'terms', 'updates', 'history']) {
        const path = `${base}${lang === 'en' ? 'en/' : ''}${page ? `${page}/` : ''}`;
        it(`initializes and links correctly at ${path}`, async () => {
          installDom(`http://localhost${path}`, [lang === 'ko' ? 'ko-KR' : 'en-US']);
          localStorage.setItem('super-saengil-language', lang === 'ko' && !page ? 'ko' : lang === 'ko' ? 'en' : 'ko');
          await loadApp();
          const { translations } = await import('./translations.js');
          expect(document.documentElement.lang).toBe(lang);
          expect(document.title).toContain(page ? translations[lang][`${page}Title`] : translations[lang].appName);
          expect(document.querySelector('.brand-image').getAttribute('src')).toBe(`${base}logo.png`);
          for (const destination of ['privacy', 'terms', 'updates', 'history']) {
            expect(document.querySelector(`${destination === "history" ? ".utility-nav" : ".site-footer"} a[href="${base}${lang === 'en' ? 'en/' : ''}${destination}/"]`)).not.toBeNull();
          }
          const target = lang === 'ko' ? 'en' : 'ko';
          document.querySelector(`[data-lang="${target}"]`).click();
          expect(location.pathname).toBe(`${base}${target === 'en' ? 'en/' : ''}${page ? `${page}/` : ''}`);
          expect(document.documentElement.lang).toBe(target);
          expect(document.querySelector('link[rel="canonical"]').href).toBe(`https://unpixelated-ideas.github.io/supersaengil/${target === 'en' ? 'en/' : ''}${page ? `${page}/` : ''}`);
        });
      }
    }
  }

  it('preserves birthday query, hash and result across mobile switching and refresh', async () => {
    const suffix = '?calendar=solar&year=1988&month=8&day=18#results';
    installDom(`http://localhost/${suffix}`);
    await loadApp();
    const select = document.querySelector('[data-lang-select]');
    select.value = 'en';
    select.dispatchEvent(new Event('change', { bubbles: true }));
    expect(location.pathname + location.search + location.hash).toBe(`/en/${suffix}`);
    expect(document.querySelector('#year').value).toBe('1988');
    expect(document.body.textContent).toContain('1988');
    await loadApp();
    expect(document.documentElement.lang).toBe('en');
    expect(document.querySelector('#year').value).toBe('1988');
    expect(document.querySelector('meta[property="og:title"]').content).toBe('Super Saengil');
  });

  it('synchronizes language and metadata on browser back and forward', async () => {
    await loadApp();
    document.querySelector('[data-lang="en"]').click();
    const navigate = (action) => new Promise((resolve) => {
      window.addEventListener('popstate', resolve, { once: true });
      history[action]();
    });
    await navigate('back');
    expect(location.pathname).toBe('/');
    expect(document.documentElement.lang).toBe('ko');
    expect(document.querySelector('meta[property="og:title"]').content).toBe('슈퍼생일');
    await navigate('forward');
    expect(location.pathname).toBe('/en/');
    expect(document.documentElement.lang).toBe('en');
    expect(document.querySelector('meta[property="og:title"]').content).toBe('Super Saengil');
  });
});

describe('Lunar Holidays page', () => {
  it('renders all columns, preserves the selected year across language changes, and orders the footer', async () => {
    installDom('http://localhost/en/holidays/');
    await loadApp();
    expect(document.querySelector('h1').textContent).toBe('Lunar Holidays');
    expect(document.querySelectorAll('.holiday-table thead th')).toHaveLength(7);
    expect(document.querySelectorAll('.holiday-table tbody tr')).toHaveLength(20);
    expect(document.querySelectorAll('.holiday-item')).toHaveLength(20);
    const year = new Date().getFullYear();
    document.querySelector('[data-holiday-year="1"]').click();
    expect(document.querySelector('#holidayYear').value).toBe(String(year + 1));
    expect(document.activeElement.dataset.holidayYear).toBe('1');
    const selectedDesignation = document.querySelector('.holiday-year-designation').textContent;
    const selectedEmoji = document.querySelector('.holiday-animal-emoji').textContent;
    document.querySelector('[data-lang="ko"]').click();
    expect(location.pathname).toBe('/holidays/');
    expect(document.querySelector('#holidayYear').selectedOptions[0].textContent).toBe(`${year + 1}년`);
    expect(document.querySelector('.holiday-year-designation').textContent).toBe(selectedDesignation);
    expect(document.querySelector('.holiday-animal-emoji').textContent).toBe(selectedEmoji);
    expect([...document.querySelectorAll('.holiday-year-indicator dt')].map(e => e.textContent)).toEqual(['띠', '색상']);
    expect(document.querySelectorAll('.holiday-table thead th')).toHaveLength(6);
    expect(document.querySelector('.holiday-table').textContent).not.toContain('Lunar New Year');
    document.querySelector('[data-holiday-year="-1"]').click();
    expect(document.querySelector('#holidayYear').value).toBe(String(year));
    expect(document.querySelector('.holiday-year-designation').textContent).not.toBe(selectedDesignation);
    expect([...document.querySelectorAll('.site-footer a')].slice(0, 3).map((a) => new URL(a.href).pathname)).toEqual(['/privacy/', '/terms/', '/updates/']);
    expect(document.title).toContain('음력 명절');
  });
});

describe('Direct holiday year selection', () => {
  it('updates holidays and zodiac together, preserves language state, and supports range endpoints', async () => {
    installDom('http://localhost/en/holidays/');
    await loadApp();
    const selectYear = (year) => {
      const select = document.querySelector('#holidayYear');
      select.value = String(year);
      select.dispatchEvent(new Event('change', { bubbles: true }));
    };
    const year = document.querySelector('#holidayYear');
    expect(year.tagName).toBe('SELECT');
    expect(year.options[0].value).toBe('1000');
    expect(year.options[year.options.length - 1].value).toBe('2127');
    selectYear(2024);
    expect(document.activeElement.id).toBe('holidayYear');
    expect(document.querySelector('.holiday-year-designation').textContent).toBe('갑진년 · 甲辰年');
    expect(document.querySelector('.holiday-animal-emoji').textContent).toBe('🐉');
    expect(document.querySelector('.holiday-table').textContent).toContain('February 10, 2024');
    document.querySelector('[data-holiday-year="1"]').click();
    expect(document.querySelector('#holidayYear').value).toBe('2025');
    document.querySelector('[data-lang="ko"]').click();
    expect(document.querySelector('#holidayYear').selectedOptions[0].textContent).toBe('2025년');
    expect(document.querySelector('.holiday-year-designation').textContent).toBe('을사년 · 乙巳年');
    selectYear(1000);
    expect(document.querySelector('[data-holiday-year="-1"]').disabled).toBe(true);
    expect(document.querySelector('[data-holiday-year="1"]').disabled).toBe(false);
    selectYear(2127);
    expect(document.querySelector('[data-holiday-year="1"]').disabled).toBe(true);
    expect(document.querySelector('[data-holiday-year="-1"]').disabled).toBe(false);
  });
});

describe("Birthday utility navigation", () => {
  it("restores the result and selected list after a holiday visit, then clears stale results on edit", async () => {
    installDom("http://localhost/en/?calendar=solar&year=1988&month=8&day=18");
    await loadApp();
    const original = location.href;
    expect(document.querySelector(".info-section")).toBeNull();
    expect(document.querySelector(".next-date time")).toBeTruthy();
    document.querySelector('[data-view="matches"]').click();
    document.querySelector('.utility-nav a[href="/en/holidays/"]').click();
    expect(location.pathname).toBe("/en/holidays/");
    expect(location.search).toBe("");
    document.querySelector('.utility-nav a[href="/en/"]').click();
    expect(location.href).toBe(original);
    expect(document.querySelector('[data-view="matches"]').getAttribute("aria-pressed")).toBe("true");
    const day = document.querySelector("#day");
    day.value = "19";
    day.dispatchEvent(new Event("input", {bubbles:true}));
    expect(document.querySelector("#searchResults")).toBeNull();
    expect(location.search).toBe("");
  });

  it("returns to the current holiday year", async () => {
    installDom("http://localhost/en/holidays/");
    await loadApp();
    document.querySelector('[data-holiday-year="-1"]').click();
    document.querySelector("[data-current-year]").click();
    expect(document.querySelector("#holidayYear").value).toBe(String(new Date().getFullYear()));
  });
});

it("keeps appearance and birthday terminology in the header and updates in the footer", async () => {
  installDom();
  await loadApp();
  expect(document.querySelectorAll(".topbar .header-controls > .control-stack .theme-toggle button")).toHaveLength(3);
  expect(document.querySelector(".header-controls > .birthday-term-control")).toBeTruthy();
  expect(document.querySelector(".topbar a[href='/updates/']")).toBeNull();
  expect(document.querySelector(".site-footer a[href='/updates/']")).toBeTruthy();
  document.querySelector('[data-lang="en"]').click();
  expect([...document.querySelectorAll(".utility-nav a")].map(a=>a.textContent)).toEqual(["Conversion","Holidays","History"]);
  expect(document.querySelector(".utility-nav a:last-child svg").innerHTML).not.toBe(document.querySelector("#birthday-tab-lunar svg").innerHTML);
});
