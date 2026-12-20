import { jejuDateLabels } from "./jeju-date-labels.js";
import { usesNumericCalendar } from "./locales.js";

const koMonths = ["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"];
const enMonths = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];

const irishMonths = ["Eanáir","Feabhra","Márta","Aibreán","Bealtaine","Meitheamh","Iúil","Lúnasa","Meán Fómhair","Deireadh Fómhair","Samhain","Nollaig"];
const irishSolarDate = new Intl.DateTimeFormat("ga-IE", { dateStyle: "long", timeZone: "UTC" });

export function formatSolar(date, lang, includePrefix = true) {
  if (!date) return "";
  if (usesNumericCalendar(lang)) {
    const value = `${date.year}년 ${date.month}월 ${date.day}일`;
    return includePrefix ? `${lang === "jje" ? jejuDateLabels.solar : "양력"} ${value}` : value;
  }
  if (lang === "ga") {
    const value = !irishSolarDate.resolvedOptions().locale.startsWith("ga")
      ? `${date.day} ${irishMonths[date.month-1]} ${date.year}`
      : irishSolarDate.format(new Date(Date.UTC(date.year, date.month - 1, date.day)));
    return includePrefix ? `Dáta gréine: ${value}` : value;
  }
  const value = `${enMonths[date.month - 1]} ${date.day}, ${date.year}`;
  return includePrefix ? `Solar: ${value}` : value;
}

export function formatIsoDate(date) {
  if (!date) return "";
  return `${date.year}-${String(date.month).padStart(2, "0")}-${String(date.day).padStart(2, "0")}`;
}

export function formatLunar(date, lang, includePrefix = true) {
  if (!date) return "";
  if (usesNumericCalendar(lang)) {
    const kind = lang === "jje" ? jejuDateLabels[date.isLeapMonth ? "leap" : "regular"] : date.isLeapMonth ? "윤달" : "평달";
    const value = `${date.year === undefined ? "" : `${date.year}년 `}${date.month}월 ${date.day}일, ${kind}`;
    return includePrefix ? `${lang === "jje" ? jejuDateLabels.lunar : "음력"} ${value}` : value;
  }
  if (lang === "ga") {
    const year = date.year === undefined ? "" : `, ${date.year}`;
    const kind = date.isLeapMonth ? ", mí bhreise" : "";
    const value = `Lá ${date.day} de mhí ghealaí ${date.month}${year}${kind}`;
    return includePrefix ? `Dáta gealaí: ${value}` : value;
  }
  const value = `Lunar ${enMonths[date.month - 1]} ${date.day}, ${date.year}`;
  return date.isLeapMonth ? `${value}, leap month` : value;
}

export function formatYear(year, lang) {
  return usesNumericCalendar(lang) ? `${year}년` : String(year);
}
