import { formatIsoDate, formatSolar } from "./format.js";
import { locales } from "./locales.js";

const strings = {
  conversion: ["Conversion", "날짜 변환", "날짜 변환", "Tiontú"],
  holidays: ["Holidays", "명절", "명절", "Féilte"],
  prompt: ["Enter a birthday", "생일 입력", "생일 입력", "Cuir isteach breithlá"],
  next: ["Next lunar birthday", "다가오는 음력 생일", "다가오는 음력 생일", "An chéad bhreithlá gealaí eile"],
  none: ["No further occurrence through 2128.", "2128년까지 다음 날짜가 없습니다.", "2128년ᄁᆞ지 다음 날짜가 엇수다.", "Níl dáta eile ann go dtí deireadh 2128."],
  upcoming: ["Upcoming", "다가오는 날짜", "다가오는 날짜", "Le teacht"],
  coincidence: ["Next Super Saengil", "다음 슈퍼생일", "다음 슈퍼생일", "An chéad Super Saengil eile"],
  add: ["Add to Calendar", "캘린더에 추가", "캘린더에 추가", "Cuir leis an bhféilire"],
  one: ["Next birthday only", "다음 생일만", "다음 생일만", "An chéad bhreithlá eile amháin"],
  five: ["Next 5 years", "향후 5년", "향후 5년", "5 bliana amach romhainn"],
  ten: ["Next 10 years", "향후 10년", "향후 10년", "10 mbliana amach romhainn"],
  future: ["All future dates", "앞으로의 모든 날짜", "앞으로의 모든 날짜", "Gach dáta amach anseo"],
  custom: ["Custom range", "기간 설정", "기간 설정", "Tréimhse shaincheaptha"],
  import: ["Import the .ics file", ".ics 파일 가져오기", ".ics 파일 가져오기", "Iompórtáil an comhad .ics"],
  hints: ["Open the file in Apple Calendar, or use Import in Google Calendar or Outlook on the web. Select your destination calendar and confirm.", "Apple 캘린더에서 파일을 열거나 Google Calendar 또는 Outlook 웹에서 가져오기를 선택하세요. 저장할 캘린더를 선택하고 확인하세요.", "Apple 캘린더에서 파일을 열거나 Google Calendar 또는 Outlook 웹에서 가져오기를 선택ᄒᆞ고 저장ᄒᆞᆯ 캘린더를 골라 줍서.", "Oscail an comhad in Apple Calendar nó roghnaigh Iompórtáil in Google Calendar nó Outlook ar an ngréasán. Roghnaigh an féilire agus deimhnigh."],
  current: ["Current year", "올해", "올히", "I mbliana"],
  jump: ["Next holiday", "다가오는 명절", "다가오는 명절", "An chéad fhéile eile"]
};

export function label(lang, key) {
  return strings[key][["en","ko","jje","ga"].indexOf(lang)];
}

export function today() {
  const now = new Date();
  return formatIsoDate({year: now.getFullYear(), month: now.getMonth()+1, day: now.getDate()});
}

export function upcoming(rows) {
  const start = today();
  return rows.filter(row => row.recurrentSolar && formatIsoDate(row.recurrentSolar) >= start);
}

export function occurrence(date, lang) {
  const value = new Date(Date.UTC(date.year, date.month-1, date.day));
  const locale = locales[lang].intl;
  const days = (value - Date.parse(today())) / 86400000;
  if (lang === "ga") {
    const weekday = ["Dé Domhnaigh","Dé Luain","Dé Máirt","Dé Céadaoin","Déardaoin","Dé hAoine","Dé Sathairn"][value.getUTCDay()];
    const relative = days === 0 ? "inniu" : days === 1 ? "amárach" : days < 366 ? "Laethanta fágtha: " + days : "";
    return `<time datetime="${formatIsoDate(date)}">${formatSolar(date, lang, false)}</time><small>${weekday}${relative ? " · " + relative : ""}</small>`;
  }
  const weekday = value.toLocaleDateString(locale, {weekday:"long", timeZone:"UTC"});
  const relative = days < 366 ? " · " + new Intl.RelativeTimeFormat(locale, {numeric:"auto"}).format(days, "day") : "";
  return `<time datetime="${formatIsoDate(date)}">${formatSolar(date, lang, false)}</time><small>${weekday}${relative}</small>`;
}
