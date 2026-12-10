import { expect, it } from "vitest";
import { translations } from "./translations.js";
import { holidays, calculationText } from "./holiday-data.js";
import { holidayCopy } from "./holiday-page.js";
import { formatLunar } from "./format.js";
import { languages, pages, parseRoute, routePath } from "./routes.js";
import { pageMetadata } from "./metadata.js";

it("covers source keys, placeholders, linked content and release entries", () => {
  const { ko, jje } = translations;
  for (const [key, source] of Object.entries(ko)) {
    const localized = jje[key];
    expect(typeof localized, key).toBe(typeof source);
    if (typeof source === "string") {
      expect(localized.trim(), key).toBeTruthy();
      const placeholders = (value) => value.match(/\{\w+\}/g) || [];
      expect(placeholders(localized)).toEqual(placeholders(source));
    } else {
      expect(localized.map((entry) => entry.kind || entry.version || typeof entry))
        .toEqual(source.map((entry) => entry.kind || entry.version || typeof entry));
      expect(localized.map((entry) => entry.body?.length || entry.items?.length))
        .toEqual(source.map((entry) => entry.body?.length || entry.items?.length));
    }
  }
  const links = (copy) => JSON.stringify(copy.historySections).match(/https?:[^\\"]+/g);
  expect(links(jje)).toEqual(links(ko));
});

it("supplies all holiday names and rules and formats leap dates", () => {
  expect(holidayCopy.jje.animals).toHaveLength(holidayCopy.ko.animals.length);
  for (const holiday of holidays) {
    expect(holiday.jje).toBeTruthy();
    expect(holiday.description.jje).toBeTruthy();
    expect(calculationText(holiday, "jje")).toBeTruthy();
  }
  expect(formatLunar({ year: 2017, month: 5, day: 1, isLeapMonth: true }, "jje"))
    .toBe("음력 2017년 5월 1일, 윤ᄃᆞᆯ");
});

it("publishes Jeju canonicals and advertises them from every public route", () => {
  const basePath = "/supersaengil/";
  for (const page of pages) {
    const path = routePath({ basePath, lang: "jje", page });
    expect(parseRoute(path)).toMatchObject({ basePath, lang: "jje", page });
    for (const lang of languages) {
      expect(pageMetadata({ lang, page }).links).toContainEqual({
        rel: "alternate", hreflang: "jje", href: "https://unpixelated-ideas.github.io" + path
      });
    }
  }
});
