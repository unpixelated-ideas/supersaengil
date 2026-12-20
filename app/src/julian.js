const MIN_JULIAN_DATE = 15821005;
const MAX_JULIAN_DATE = 19230215;
const monthLengths = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

export function isInJulianInputRange({ year, month, day }) {
  if (![year, month, day].every(Number.isInteger)) return false;
  if (month < 1 || month > 12 || day < 1 || day > 31) return false;
  const date = year * 10000 + month * 100 + day;
  return date >= MIN_JULIAN_DATE && date <= MAX_JULIAN_DATE;
}

export function julianToGregorian(date) {
  if (!isInJulianInputRange(date)) return null;
  const { year, month, day } = date;
  const daysInMonth = month === 2 && year % 4 === 0 ? 29 : monthLengths[month - 1];
  if (day > daysInMonth) return null;

  // Convert via the integer Julian Day Number, with March as the first month.
  // https://www.webexhibits.org/calendars/calendar-christian.html
  const shift = Math.floor((14 - month) / 12);
  const shiftedYear = year + 4800 - shift;
  const shiftedMonth = month + 12 * shift - 3;
  const julianDay = day + Math.floor((153 * shiftedMonth + 2) / 5)
    + 365 * shiftedYear + Math.floor(shiftedYear / 4) - 32083;

  const gregorianDays = julianDay + 32044;
  const centuries = Math.floor((4 * gregorianDays + 3) / 146097);
  const daysWithinCentury = gregorianDays - Math.floor(146097 * centuries / 4);
  const years = Math.floor((4 * daysWithinCentury + 3) / 1461);
  const daysWithinYear = daysWithinCentury - Math.floor(1461 * years / 4);
  const months = Math.floor((5 * daysWithinYear + 2) / 153);

  return {
    year: 100 * centuries + years - 4800 + Math.floor(months / 10),
    month: months + 3 - 12 * Math.floor(months / 10),
    day: daysWithinYear - Math.floor((153 * months + 2) / 5) + 1
  };
}
