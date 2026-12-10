# 제주어 review and verification

The locale uses the `jje` BCP 47 and ISO 639-3 code, left-to-right Hangul, and the names 제주어 and Jeju. Korean remains the default. The desktop and mobile header selectors appear on all pages. The app has no independent onboarding or settings page. Irish retains its existing direct-link preview behavior. Static entries cover the calculator, history, holidays, privacy, terms, and updates. Every public language advertises the corresponding Jeju entry through hreflang.

## Copy and research

All 142 Korean source catalog keys have Jeju equivalents, including the five history sections, five privacy sections, ten terms sections, and 15 historical release entries. Holiday copy covers 20 observances, the date rules, zodiac and public-holiday labels. Standard Korean holiday names and sexagenary-year designations remain individually language-tagged where the existing holiday UI identifies them as Korean. Calculator results, announcements, validation messages, clipboard output and both calendar export paths use Jeju copy. Release dates and external links come from the existing product content.

References used for orthography, script, wording and register are separate from the distributed resources.

- 제주어왓 for headwords and contemporary usage. [Jeju Studies Research Center dictionary introduction](https://www.jeju.go.kr/jejueo/introduction/plan.htm)
- 제주어 표기법 and the Udo transcription project for orthography and the treatment of written Jeju. [Orthography commentary](https://jeju.go.kr/jedu/map/jeju.htm?act=view&seq=34), [transcription principles](https://www.jeju.go.kr/jedu/map/jeju.htm?act=view&seq=500)
- National Institute of Korean Language for regional-language context. [Regional language and culture report](https://www.korean.go.kr/common/download.do?c_file_name=b2b85b8b-0c2d-4204-8386-a19d1a9ccc66.pdf&file_path=reportData)
- William O’Grady, Changyong Yang and Sejung Yang for the distinct language system, morphology and sentence endings. [Jejueo: Korea’s Other Language](https://www.cambridge.org/core/books/abs/cambridge-handbook-of-korean-linguistics/jejueo-koreas-other-language/054E5978B9D9331642DA4FEEB09EB36F)

### Fluent review queue

- Review consistency and naturalness of polite `-수다`, `-우다`, `-꽈`, and `-ᆸ서` in action labels, questions and complete sentences.
- Confirm the register and orthography of 달력 셈, 윤ᄃᆞᆯ, 평ᄃᆞᆯ, 거꾸로 ᄎᆞᆽ기, the zodiac animal names, and the 생일/생신 display setting.
- Review calendrical terminology, place and holiday names in the history and holidays pages, especially where a shared technical term or historical proper name is kept.
- Review legal text against the Korean and English originals. Pay particular attention to warranty, limitation of liability, material-change notice, privacy and New York jurisdiction.

## Formatting and platform boundaries

Numeric dates keep year–month–day order with 년, 월 and 일. The holiday table uses `ko-KR` for Gregorian date formatting in UTC. Other Gregorian date labels and the release log format numeric values directly, and the lunar date formatter supplies Jeju prefixes and 윤ᄃᆞᆯ/평ᄃᆞᆯ. The tested Node runtime returned no `jje` support for `Intl.DateTimeFormat` or `Intl.Segmenter`. Year, month, day, totals and ranges use decimal digits with translated labels. This product has no app-formatted weekdays, times, relative time, grammatical plural rules, natural-language collation or text-search feature. Birthday and holiday searches compare dates numerically.

The date picker, native option popup, title tooltips, IME, screen reader voice, external feedback form (existing Korean form) and calendar import presentation are browser, OS or third-party controlled. The language tag is exposed in the DOM. Pronunciation and Jeju voice availability were not verified. The shared install manifest and artwork remain the bilingual product identity. Jeju needs no installed font or runtime CDN. Cold offline launch has the same limitation as the existing site, which has no service worker. Once loaded, the font remains usable on the open page without further requests. Fresh offline navigation depends on the browser's HTTP cache.

Calendar names and filenames retain conjoining jamo. The export folds lines at valid UTF-8 code-point boundaries at a maximum of 75 octets, and unfolding restores the exact sequence, including jamo across fold boundaries. The app has no import parser, character counter, or character-based truncation. Filenames are sanitized as before and retain historical sequences without NFC recomposition. Filesystem or calendar-client length handling is external.

## Rendering and tests

Run `pnpm dev` and open `/dev/jeju-font.html` to repeat the development-only check. Vite builds the app entry only and the static route generator never copies the fixture. The screen shows code points, font-load status and measured advances, alongside system and NAVER font samples at 16, 24 and 48 px and weights 400, 600 and 700.

On macOS Safari and the Mac in-app browser, the downloaded font showed the three jamo in ᄒᆞᆫ (U+1112 U+119E U+11AB) as one block. Five historical combinations, including double araea, each matched the modern comparison glyph's 42.82 px advance at 48 px. The tested samples had no visible clipping, overlap or missing glyphs. The system stack separated jamo for these cases. Chrome on the same Mac also loaded the font and reported the same six advances. The production preview server recorded no font request on the cold English visit, a font request on the Jeju visit, and a cache revalidation (304) on return. The built app under a host path also retained both notice paragraphs with `font-src 'none'`, and the historical glyphs visibly fell back.

The in-app browser exercised the calculator, localized dialog, historical name input, mobile selector, narrow layout (355 CSS px reported by the browser), dark appearance, holiday direct routing, reload, Back/Forward, notice dismissal and focus. The preview was also opened in Safari. Physical iOS, iPadOS, Android and Windows devices, Edge, Firefox, mobile text scaling, assistive voice performance, and measured zoom/contrast results remain unverified. Firefox automation timed out. Xcode blocked the simulator availability check pending license acceptance. The narrow test was a viewport override, with no mobile OS emulation.

`pnpm test` passed 128 tests. `pnpm build` emitted 24 static routes, including all six Jeju entries and no diagnostic entry. Vite reported approximately 75.18 kB gzip for JavaScript and 8.23 kB gzip for CSS before inlining. The complete catalog remains in the existing shared app bundle. The 1.68 MB WOFF2 is a separate static asset, only requested for active Jeju or historical name input, and follows ordinary browser HTTP caching. See [third-party notices](../THIRD_PARTY_NOTICES.md).
