import { expect, it } from "vitest";
import { isSupportedBirthdaySolar } from "./calendar.js";
import { isInJulianInputRange, julianToGregorian } from "./julian.js";

const date = (year, month, day) => ({ year, month, day });

it.each([
  [date(1582, 10, 5), date(1582, 10, 15)],
  [date(1582, 10, 14), date(1582, 10, 24)],
  [date(1600, 2, 29), date(1600, 3, 10)],
  [date(1701, 1, 1), date(1701, 1, 12)],
  [date(1700, 2, 29), date(1700, 3, 11)],
  [date(1801, 1, 1), date(1801, 1, 13)],
  [date(1800, 2, 29), date(1800, 3, 12)],
  [date(1895, 12, 25), date(1896, 1, 6)],
  [date(1900, 2, 29), date(1900, 3, 13)],
  [date(1901, 1, 1), date(1901, 1, 14)],
  [date(1923, 2, 15), date(1923, 2, 28)]
])("converts Julian %j to Gregorian %j", (julian, gregorian) => {
  expect(isInJulianInputRange(julian)).toBe(true);
  expect(julianToGregorian(julian)).toEqual(gregorian);
  expect(isSupportedBirthdaySolar(gregorian)).toBe(true);
});

it.each([date(1582, 10, 4), date(1923, 2, 16), date(2026, 1, 1), date(1900, 2.5, 1)])(
  "rejects %j outside the Julian input range", (julian) => {
    expect(isInJulianInputRange(julian)).toBe(false);
    expect(julianToGregorian(julian)).toBeNull();
  }
);

it.each([date(1689, 2, 29), date(1700, 2, 30), date(1900, 4, 31)])(
  "offers Julian input for raw entries in range but rejects impossible Julian date %j", (julian) => {
    expect(isInJulianInputRange(julian)).toBe(true);
    expect(julianToGregorian(julian)).toBeNull();
  }
);
