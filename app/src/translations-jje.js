import { jejuDateLabels } from "./jeju-date-labels.js";
import { formatSolar } from "./format.js";

export const jeju = {
  holidaysTitle: "음력 멩질",
  holidaysDescription: "한국 멩질과 철 따라 돌아오는 풍속 스무 가지의 양력·음력 날과 날짜 세는 법을 봅서.",
  appName: "슈퍼생일",
  subtitle: "Super Saengil",
  languageLabel: "말 · Language",
  appearanceLabel: "화면 · Appearance",
  fontNoticeLabel: "제주어 옛한글 표시 안내",
  reset: "처음으로",
  system: "기기대로",
  light: "ᄇᆞᆰ게",
  dark: "어둡게",
  solarTab: "양력 생일",
  enterJulian: "율리우스력 날짜로 넣기",
  julianHeading: "율리우스력 날짜 넣기",
  gregorianEquivalent: "그레고리력으로 바꾼 날짜",
  enterGregorian: "그레고리력 날짜로 넣기",
  julianHelpLabel: "율리우스력 안내",
  julianHelp: "율리우스력은 그레고리력이 들어오기 전에 여러 나라에서 쓰던 달력이우다. 오래된 가족 기록엔 율리우스력 날짜를 썼을 수도 이수다.",
  julianMissing: "해, 월, 일을 넣어 줍서.",
  julianInvalid: "율리우스력에 엇는 날짜우다.",
  julianRange: "율리우스력으론 1582년 10월 5일부떠 1923년 2월 15일ᄁᆞ지 넣을 수 이수다.",
  chooseSolarDate: "달력에서 양력 생일 고르기",
  lunarTab: "음력 생일",
  birthYear: "난 해",
  birthMonth: "월",
  birthDay: "일",
  yearPlaceholder: "1988",
  monthPlaceholder: "8",
  dayPlaceholder: "18",
  lunarMonth: "음력 월",
  lunarDay: "음력 일",
  monthType: "윤ᄃᆞᆯ이우꽈?",
  regularMonth: "아니, 평ᄃᆞᆯ",
  leapMonth: "예, 윤ᄃᆞᆯ",
  leapMonthHelp: "음력 생일은 대개 평ᄃᆞᆯ이우다. 집안 기록에 윤ᄃᆞᆯ이라고 써 이실 때만 윤ᄃᆞᆯ을 고릅서.",
  check: "ᄎᆞᆽ기",
  matchingYears: "ᄀᆞᇀ은 날 오는 해",
  showThrough: "2128년ᄁᆞ지 보기",
  matchingDescription: "적어 준 생일로 셈ᄒᆞ연 음력 생일과 양력 생일이 ᄒᆞᆫ날에 드는 해를 모았수다.",
  noMatchesTitle: "ᄀᆞᇀ은 날 오는 해가 엇수다",
  noMatchesBody: "고른 범위 안엔 두 생일의 달과 날이 ᄀᆞᇀ아지는 해가 엇수다.",
  converted: "두 달력으로 본 생일",
  solarPrefix: jejuDateLabels.solar,
  lunarPrefix: jejuDateLabels.lunar,
  regularSuffix: jejuDateLabels.regular,
  leapSuffix: jejuDateLabels.leap,
  allYears: "모든 해",
  addThrough: "2128년ᄁᆞ지 더ᄒᆞ기",
  year: "해",
  solarBirthday: "양력 생일",
  gregorianLunarBirthday: "음력 생일의 양력 날",
  lunarBirthday: "음력 날",
  match: "ᄀᆞᇀ은 날이우꽈?",
  matchLabel: "ᄀᆞᇀ음",
  noMatch: "다름",
  missing: "엇음",
  expand: "더 보기",
  showAll: "몽땅 보기",
  collapse: "접기",
  hide: "줄이기",
  footerNote: "2050년ᄁᆞ진 KARI/KASI 기준 자료로 음력을 셈ᄒᆞ고, 그 뒤론 한국 표준시에 맞춘 천문 음력 법으로 셈ᄒᆞᆸ니다.",
  recurrenceNoteRegular: "해마다 음력으로 ᄀᆞᇀ은 달 ᄀᆞᇀ은 날을 셈ᄒᆞ되 평ᄃᆞᆯ만 봅서.",
  recurrenceNoteLeap: "해마다 음력으로 ᄀᆞᇀ은 달 ᄀᆞᇀ은 날을 셈ᄒᆞ되 윤ᄃᆞᆯ만 봅서. 그 해에 그 윤ᄃᆞᆯ이 어시민 ‘엇음’으로 나옵니다.",
  missingFields: "달이영 날을 적읍서.",
  invalidGregorian: "양력에 그런 날이 엇수다.",
  invalidLunar: "음력에 그런 날이 엇수다.",
  invalidDay: "고른 달엔 그런 날이 엇수다.",
  invalidLeap: "난 해엔 고른 윤ᄃᆞᆯ이 엇수다.",
  unsupportedYear: "양력 1582년 10월 15일부터 2128년 12월 31일ᄁᆞ지 셈ᄒᆞᆯ 수 이수다.",
  reverseUnsupportedYear: "1900년부터 2127년ᄁᆞ지 ᄎᆞᆽ을 수 이수다.",
  conversionFailure: "달력 날짜를 바꾸지 못ᄒᆞ엿수다. 적은 값을 다시 봅서.",
  completed: "셈을 다 ᄒᆞ엿수다.",
  passwordTitle: "비밀번호",
  unlock: "열기",
  close: "ᄃᆞᆮ기",
  passwordError: "비밀번호가 안 맞수다.",
  passwordPlaceholder: "비밀번호",
  searchMode: "ᄎᆞᆽ는 법",
  normalSearch: "생일로 ᄎᆞᆽ기",
  reverseSearch: "거꾸로 ᄎᆞᆽ기",
  reverseTitle: "거꾸로 ᄎᆞᆽ기",
  reverseCalendarType: "거꾸로 ᄎᆞᆽ을 달력 종류",
  reverseSolarDescription: "이 양력 날에 맞는 음력 생일을 ᄎᆞᆽ아봅서.",
  reverseLunarDescription: "이 음력 날에 맞는 양력 생일을 ᄎᆞᆽ아봅서.",
  targetYear: "년",
  targetMonth: "월",
  targetDay: "일",
  reverseResultsTitle: "거꾸로 ᄎᆞᄌᆞᆫ 결과",
  reverseResultsSubtitle: "양력과 음력으로 본 난 날",
  reverseMatchingDescription: "고른 날과 양력·음력의 짝이 ᄀᆞᇀ은 출생 연도우다.",
  reverseYearRange: "1900년부터 고른 해ᄁᆞ지",
  moreYears: "+ {count}개 더",
  targetDate: "고른 날",
  solarBirthDate: "양력으로 난 날",
  lunarBirthDate: "음력으로 난 날",
  downloadCalendar: "달력 파일 받기",
  downloadTitle: "달력 파일 받기",
  downloadNameLabel: "이름",
  downloadNamePlaceholder: "이름 (선택)",
  downloadNameHelp: "이름을 써 두민 달력 일정 제목에 ᄀᆞ치 나옵니다. 이름을 안 써도 파일을 받을 수 이수다.",
  downloadBirthdayTermLabel: "생일 또는 생신",
  honorificLegalNotice: "슈퍼생일이 앱의 공식 이름이우다. 슈퍼생신은 화면에서 고를 수 있는 표시 이름이곡, 따로 된 서비스 이름이나 법적 이름이 아니우다.",
  downloadStartYearLabel: "첫해",
  downloadEndYearLabelShort: "마지막 해",
  downloadCountValue: "날짜 {count}개",
  downloadStartYearAria: "달력 파일에 담을 첫해",
  downloadEndYearLabel: "달력 파일에 담을 마지막 해",
  downloadCreatingTitle: "달력 파일 만드는 중",
  downloadCreatingBody: "달력 파일을 만들엄수다…",
  downloadReadyTitle: "달력 파일 준비됨",
  downloadReadyBody: "이제 달력 파일을 받읍서.",
  downloadWarningCount: "달력 앱은 대개 그레고리력(양력)으로 되풀이 일정을 잡수다. 그 때문에 이 ICS 파일은 날짜 {count}개를 각각 다른 일정으로 담암수다.",
  downloadWarningManual: "나중에 고치거나 지울 땐 일정마다 따로 고치거나 지워사 ᄒᆞᆯ 수 이수다.",
  copyResults: "결과 복사ᄒᆞ기",
  copied: "복사ᄒᆞ엿수다.",
  reverseCopyHeading: "생일 거꾸로 ᄎᆞᆽ기",
  reverseCopyPrompt: "아래 날짜 가운데 ᄒᆞᆫ날에 태어난 이름난 사람이나 소셜 미디어 보기를 ᄎᆞᆽ아 줍서.",
  missingReverseDates: "그 음력 날이 엇는 해",
  iconLogo: "반짝이는 로고",
  iconSearch: "ᄎᆞᆽ기",
  iconCheck: "ᄀᆞᇀ음",
  iconNo: "다름",
  inputHelp: "난 날을 적으민 두 생일이 ᄒᆞᆫ날에 오는 해를 2128년ᄁᆞ지 셈ᄒᆞᆸ니다.",
  homeDescription: "음력 생일이 양력으로 어느 날인지 2128년ᄁᆞ지 알아봅서. 일정 파일을 받앙 쓰는 달력 앱에 넣을 수 이수다.",
  infoHeadline: "음력 생일을 <span>내 달력에</span>.",
  infoSubheadline: "해마다 음력 생일이 양력으로 어느 날 오는지 보곡, 늘 쓰는 달력 앱에 넣어봅서.",
  infoCard1Title: "음력 생일 ᄎᆞᆽ기",
  infoCard1Body: "양력이나 음력으로 난 날을 적엉 두 달력의 날짜가 어떻게 짝이 되는지 봅서.",
  infoCard2Title: "앞으로 올 생일 보기",
  infoCard2Body: "2128년ᄁᆞ지 음력 생일이 돌아오는 양력 날을 보멍 나와 집안 식구, 벗덜 생일을 챙깁서.",
  infoCard3Title: "내 달력에 음력 생일 넣기",
  infoCard3Body: "일정 파일을 받앙 Apple Calendar, Google Calendar, Outlook이나 이 파일을 읽는 다른 달력 앱에 넣읍서.",
  privacyLink: "개인정보 처리방침",
  privacyTitle: "개인정보 처리방침",
  privacyUpdated: "마지막으로 고친 날 · 2026년 8월 18일",
  privacyIntro: [
    "슈퍼생일(Super Saengil)은 개인정보를 지키는 일을 중요하게 여경 만든 도구우다.",
    "계정을 만들 필요가 엇수다. 광고나 분석 추적기를 쓰지 않고, 개인정보를 팔거나 나누지 않수다."
  ],
  privacySections: [
    { title: "적어 넣은 생일", body: [
      "적어 넣은 날짜와 다른 정보는 셈ᄒᆞ는 데에만 쓰고, 쓰시는 분의 기기 안에서 처리ᄒᆞᆸ니다.",
      "입력한 생일이나 날짜를 서버나 제3자에게 보내거나 거기에 저장ᄒᆞ지 않수다."
    ] },
    { title: "기기에 남는 설정", body: [
      "고른 말, 화면, 마지막 입력 방식은 브라우저의 localStorage에 둡니다. 옛한글 안내를 ᄃᆞᆮ은 기록은 그 브라우저 세션 동안 sessionStorage에 둡니다.",
      "이 설정은 브라우저 안에만 남곡 슈퍼생일 서버로 보내지 않수다."
    ] },
    { title: "나눌 수 있는 주소", body: [
      "셈이 끝나민 고른 달력과 날짜를 주소의 쿼리에 담을 수 이수다. 그 주소로 결과를 다시 열거나 다른 사람에게 보내도 됩니다.",
      "주소를 보내민 받은 사람이 거기 담긴 날짜를 볼 수 이수다."
    ] },
    { title: "사이트를 열 때 쓰는 기술 정보", body: [
      "현재 앱은 분석, 광고, 오류 감시, 외부 글꼴 요청, 외부 API 호출이나 쿠키를 쓰지 않수다. 제주어 옛한글 글꼴은 이 사이트에서 받수다.",
      "인터넷에 사이트를 올려 두민 호스팅 업체는 페이지를 보내고 보안을 지키려고 IP 주소, 브라우저 정보, 요청한 페이지 ᄀᆞᇀ은 기본 정보를 처리ᄒᆞᆯ 수 이수다. 슈퍼생일은 그걸 행동 추적이나 광고에 쓰지 않수다."
    ] },
    { title: "방침을 고칠 때", body: ["앞으로 개인정보 처리 방식이 바뀌민 이 방침도 그에 맞게 고치쿠다."] }
  ],
  termsLink: "이용약관",
  historyLink: "음력 알아보기",
  updatesLink: "고친 기록",
  feedbackLink: "의견 보내기",
  updatesTitle: "고친 기록",
  updatesUpdated: "마지막으로 고친 날 · 2026년 12월 30일",
  updatesIntro: "슈퍼생일에 더ᄒᆞ거나 고친 일을 모았수다.",
  historyTitle: "음력 이야기",
  historyDescription: "한국에서 음력이 어떻게 이어져 왔고 날짜를 어떻게 세는지 알아봅서.",
  historySections: [
    { title: "한국 음력의 뿌리", kind: "section", body: [
      "중국에선 늦어도 기원전 1300년 무렵부터 <a href=\"https://www.cits.net/china-travel-guide/chinese-lunar-calendar-wisdom-of-ancestors.html\" target=\"_blank\" rel=\"noopener noreferrer\">음력</a>을 썼수다. 그 역법이 한반도로 건너왔지만 언제 처음 썼는지는 확실치 않수다. 554년에 <a href=\"https://encykorea.aks.ac.kr/Article/E0013723\" target=\"_blank\" rel=\"noopener noreferrer\">역박사를 일본에 보낼</a> 만큼 역법 지식이 이미 발전해 이서수다. 조선 세종 때인 1442년엔 천문학자덜이 중국과 다른 곳의 셈법을 조선 실정에 맞게 고쳐, 중국 기준에만 기대지 않고 <a href=\"https://contents.history.go.kr/mobile/nh/view.do?levelId=nh_027_0020_0020_0050_0010\" target=\"_blank\" rel=\"noopener noreferrer\">한양, 지금의 서울</a>을 기준으로 삼았수다.",
      "중국과 한국의 음력은 평년에 열두 달이우다. 한 달 길이는 고정되지 않고 달이 차고 기우는 주기에 따라 스물아흐레나 서른 날이 됩주. 스물아흐레면 소월(小月), 서른 날이면 <a href=\"https://encykorea.aks.ac.kr/Article/E0013723\" target=\"_blank\" rel=\"noopener noreferrer\">대월(大月)</a>이우다."
    ] },
    { title: "음력과 양력은 어떻게 세우꽈?", kind: "section", body: [
      "서유럽에선 1582년에 교황 그레고리오 13세가 <a href=\"https://aa.usno.navy.mil/faq/calendars\" target=\"_blank\" rel=\"noopener noreferrer\">그레고리력</a>을 처음 들여왔수다. 율리우스 카이사르의 이름을 딴 앞선 달력은 태양년을 조금 길게 잡아 1582년 무렵엔 열흘쯤 어긋났수다. 대개 가톨릭 나라덜이 1582년부터 먼저 받아들이고 여러 개신교 나라는 한참 뒤에 받아들였수다. 영국과 나중에 미국이 된 식민지덜은 1752년에 이 달력으로 바꾸멍 <a href=\"https://www.historic-uk.com/HistoryUK/HistoryofBritain/Give-us-our-eleven-days/\" target=\"_blank\" rel=\"noopener noreferrer\">열ᄒᆞ루를 건너뛰었수다</a>.",
      "중국과 한국의 음력은 열아홉 해에 일곱 번쯤 <a href=\"https://encykorea.aks.ac.kr/Article/E0013723\" target=\"_blank\" rel=\"noopener noreferrer\">윤ᄃᆞᆯ</a>을 더ᄒᆞᆸ니다. 더 넣은 달이 아니민 평ᄃᆞᆯ이우다. 그레고리력은 보통 네 해에 ᄒᆞᆫ번 2월 29일을 더ᄒᆞ곡, 세기가 바뀌는 해는 <a href=\"https://aa.usno.navy.mil/faq/leap_years\" target=\"_blank\" rel=\"noopener noreferrer\">400으로 나누어떨어져사</a> 윤년이 됩주.",
      "한국에서 전해 오는 달력은 엄밀히는 <a href=\"https://encykorea.aks.ac.kr/Article/E0013723\" target=\"_blank\" rel=\"noopener noreferrer\">태음태양력</a>이우다. 한 달은 달이 차고 기우는 데에 맞추곡, 철이 어긋나지 않게 태양년에 맞춰 윤ᄃᆞᆯ을 더ᄒᆞᆸ니다. 이 사이트에선 알기 쉽게 음력이라고 부릅주."
    ] },
    { title: "한국에 그레고리력이 들어온 때", kind: "section", body: [
      "조선 말 고종 때 개혁으로 <a href=\"https://contents.history.go.kr/id/tg_004_0070\" target=\"_blank\" rel=\"noopener noreferrer\">1896년 1월 1일</a>부터 그레고리력을 썼수다. 중국에선 청나라가 무너지고 중화민국이 들어선 뒤 <a href=\"https://blogs.loc.gov/law/2016/02/transition-from-the-lunar-calendar-to-the-western-calendar-under-chinese-law/\" target=\"_blank\" rel=\"noopener noreferrer\">1912년 1월 1일</a>에 받아들였수다. 지금은 중국, 홍콩, 마카오, 북한, 남한, 대만에서 민간 행정에 그레고리력을 쓰곡 멩질과 풍속엔 옛 태음태양력도 씁니다."
    ] },
    { title: "참고 · 북한의 주체연호", kind: "note", body: [
      "북한에선 1997년부터 김일성이 난 1912년을 주체 원년으로 삼는 연호도 썼수다. 주체 113년인 2024년 10월에 관영 매체가 주체연호를 쓰던 걸 그만두곡 대개 그레고리력 연도만 씁니다. <a href=\"https://en.yna.co.kr/view/AEN20241017006100315\" target=\"_blank\" rel=\"noopener noreferrer\">연합뉴스</a>에선 주체연호가 사실상 안 쓰이는 걸로 보인다고 전ᄒᆞ엿수다."
    ] },
    { title: "슈퍼생일이 무신 말이우꽈?", kind: "conclusion", body: [
      "해마다 돌아오는 양력 생일과 음력 생일이 ᄒᆞᆫ날에 드는 해를 ‘슈퍼생일’이라고 ᄀᆞᆯ읍니다. 이를테민 양력 1988년 8월 18일에 난 사람은 음력으로 7월 7일에 난 거우다. 다음번에 두 날이 겹치는 2075년에 그 사람의 슈퍼생일을 지낼 수 이수다."
    ] }
  ],
  termsTitle: "이용약관",
  termsUpdated: "마지막으로 고친 날 · 2026년 8월 18일",
  backToHome: "슈퍼생일로 돌아가기",
  termsIntro: [
    "슈퍼생일(Super Saengil)에 ᄒᆞᆫ저 옵서예. 이 약관은 사이트와 그 기능을 쓸 때 따를 조건을 ᄀᆞᆯ아 드립니다.",
    "슈퍼생일을 쓰민 이 약관에 동의ᄒᆞ게 됩주. 동의ᄒᆞ지 않으민 사이트를 쓰지 맙서."
  ],
  termsSections: [
    { title: "1. 슈퍼생일 소개", body: [
      "슈퍼생일은 양력과 음력 생일을 비롯한 날짜와 달력 정보를 셈ᄒᆞ고 바꾸고 견줘 보는 무료 정보 도구우다.",
      "개인적으로 써 보거나 정보를 얻는 데에 한ᄒᆞ영 제공ᄒᆞᆸ니다."
    ] },
    { title: "2. 정보의 정확성", body: [
      "셈과 정보가 정확ᄒᆞ고 쓸모 이시게 힘쓰지만, 달력 셈은 복잡ᄒᆞᆯ 수 이수다. 사이트에서 내는 셈, 변환, 날짜나 다른 결과가 늘 정확ᄒᆞ고 온전ᄒᆞ며 틀린 데가 엇다고 보장ᄒᆞ지 못ᄒᆞᆸ니다.",
      "중요한 일에 결과를 쓰기 전에 따로 확인ᄒᆞᆸ서. 날짜가 맞느냐에 따라 큰 결과가 생길 법률, 금융, 의료, 정부 업무나 다른 일에는 슈퍼생일에 의존ᄒᆞ지 맙서."
    ] },
    { title: "3. 사이트 쓰는 법", body: [
      "법에 맞게 개인적으로 쓰거나 정보를 얻는 데 슈퍼생일을 쓸 수 이수다.",
      "사이트 운영이나 보안을 일부러 방해ᄒᆞ거나 허락 어시 시스템에 들어가려 ᄒᆞ지 맙서. 사이트에 지나친 부담을 주거나 다른 사람의 이용을 막는 방식으로 자동화 도구를 써도 안 됩주."
    ] },
    { title: "4. 지식재산권", body: [
      "슈퍼생일의 이름, 브랜드, 디자인, 원문, 그림, 소프트웨어와 이 사이트에서 독자적으로 만든 다른 요소는 관련 지식재산권법으로 보호받수다.",
      "달력 날짜, 달력 체계, 역사 사실, 공공 영역에 속ᄒᆞ거나 우리 것이 아닌 정보에 대해 이 약관으로 소유권을 주장ᄒᆞ지 않수다.",
      "슈퍼생일에서 나온 결과는 개인적으로 쓰거나 정보를 얻는 데 쓸 수 이수다."
    ] },
    { title: "5. 보증에 관한 사항", body: [
      "슈퍼생일은 ‘있는 그대로’, ‘쓸 수 있는 상태 그대로’ 내어줍니다.",
      "관련 법이 허용ᄒᆞ는 최대 범위에서 사이트나 결과의 운영, 이용 가능 여부, 정확성, 신뢰성, 적합성에 대해 명시적이든 묵시적이든 어떤 보증도 ᄒᆞ지 않수다.",
      "언제나 쓸 수 이시며, 멈추는 일 어시 안전ᄒᆞ게 돌아가고, 틀린 데가 엇을 거라고 보장ᄒᆞ지 않수다."
    ] },
    { title: "6. 책임의 한계", body: [
      "관련 법이 허용ᄒᆞ는 최대 범위에서 슈퍼생일과 그 소유자 또는 운영자는 사이트나 거기서 내어 준 정보를 쓰거나 못 쓰거나 그 정보에 의존ᄒᆞ여 생긴 직접·간접·부수적·결과적·특별 또는 그 밖의 손해나 손실, 또는 그와 관련된 손해나 손실에 책임을 지지 않수다.",
      "관련 법이 빼거나 제한ᄒᆞ지 못ᄒᆞ게 ᄒᆞ는 책임은 이 약관으로 빼거나 제한ᄒᆞ지 않수다."
    ] },
    { title: "7. 다른 곳으로 가는 링크", body: [
      "슈퍼생일엔 제3자의 사이트나 자료로 가는 링크가 이실 수 이수다. 우린 그런 사이트를 관리ᄒᆞ지 않곡 그 내용, 이용 가능 여부, 개인정보 처리 관행이나 다른 활동에 책임을 지지 않수다."
    ] },
    { title: "8. 슈퍼생일이 바뀔 때", body: [
      "언제든 기능을 고치거나 더ᄒᆞ거나 빼고, 잠시 멈추거나 그만둘 수 이수다.",
      "이 약관도 때때로 고칠 수 이수다. 고치민 이 페이지 위의 마지막으로 고친 날이 바뀝주.",
      "뉴욕법에선 사이트를 계속 쓴다는 것만으로 바뀐 온라인 약관에 반드시 동의한 것이 되진 않수다. 약관이 크게 바뀌민 합리적으로 보아 눈에 띄게 알리쿠다."
    ] },
    { title: "9. 개인정보", body: [
      "슈퍼생일은 계정을 요구ᄒᆞ지 않고, 서비스를 하멍 개인정보를 일부러 모으거나 저장ᄒᆞ거나 추적ᄒᆞ지 않수다.",
      "더 자세한 건 개인정보 처리방침을 봅서."
    ] },
    { title: "10. 적용되는 법", body: [
      "법률 충돌 원칙과 관계어시 이 약관엔 뉴욕주 법이 적용됩주.",
      "법이 허용ᄒᆞ는 범위에서 이 약관이나 슈퍼생일로 생기거나 그에 관련된 다툼은 뉴욕주 뉴욕시에 있는 주 법원과 연방 법원의 관할에 따릅니다."
    ] }
  ]
};

const updateNotes = {
  "v1.0.1": [
    "새해 福 하영 받읍서!",
    "아일랜드어로 의견을 보낼 수 있는 설문지를 더ᄒᆞ엿수다.",
    "제주어로 의견 보내기를 누르면 구글 설문지 글꼴로는 제주어 글자가 제대로 안 보일 수 이서난 한국어 설문지로 안내ᄒᆞ는 이유를 알려 주게 ᄒᆞ엿수다."
  ],
  "v1.0": [
    "macOS 27.3, iOS 27.3, visionOS 27.3, iPadOS 27.3의 Safari에서 화면을 ᄇᆞᆰ게나 어둡게 골라도 적응형 다크 모드가 그 설정을 바꿔 버리던 걸 고쳤수다."
  ],
  "v0.9.9": [
    "생일을 ᄎᆞᆽ을 때 율리우스력으로 1582년 10월 5일부터 1923년 2월 15일까지 날짜를 넣을 수 있게 ᄒᆞ엿수다.",
    "브라우저에서 앱의 언어를 바꾸지 못ᄒᆞ던 걸 고쳤수다.",
    "원ᄒᆞ는 화면으로 더 쉽게 갈 수 있게 화면 구성을 다듬었수다."
  ],
  "v0.9.8": ["아일랜드어와 제주어로도 쓸 수 있게 ᄒᆞ엿수다."],
  "v0.9.7": ["그레고리력이 처음 시행된 1582년 10월 15일을 셈ᄒᆞᆯ 수 있는 첫 양력 날로 정ᄒᆞ엿수다."],
  "v0.9.6": ["슈퍼생일 쓰는 법을 바로 알아볼 수 있게 화면을 두루 고쳤수다.", "편ᄒᆞ게 ᄎᆞᆽ을 수 있게 검색을 다듬었수다."],
  "v0.9.5": ["슈퍼생일로 무신 일을 ᄒᆞ는지 알기 쉽게 글을 다듬었수다.", "화면이랑 요소가 부드럽게 바뀌도록 움직임을 더ᄒᆞ엿수다.", "Microsoft Edge에서 PWA로 설치ᄒᆞᆯ 수 있게 고쳤수다.", "태블릿에서 화면이 틀어지던 걸 고쳤수다.", "<strong>음력 멩질</strong>에서 해를 더 쉽게 바꿀 수 이수다.", "띠 동물과 그에 맞는 빛깔을 더ᄒᆞ엿수다."],
  "v0.9.4": ["해마다 멩질 날짜가 어떻게 바뀌는지 보는 <strong>음력 멩질</strong> 페이지를 열었수다.", "<strong>고친 기록</strong>에서 버전마다 바뀐 일을 읽기 쉽게 모양과 글을 다듬었수다."],
  "v0.9.3": ["한국어와 영어 <strong>음력 알아보기</strong>를 짤막한 토막으로 나눠 읽고 ᄎᆞᆽ기 쉽게 고쳤수다.", "양력 탭에 날짜 고르는 달력을 더ᄒᆞ연 달을 일일이 넘길 일 어시 원하는 날을 골라집니다."],
  "v0.9.2": ["브라우저 탭에서 사이트를 알아볼 아이콘을 더ᄒᆞ엿수다.", "iMessage나 Discord ᄀᆞᇀ이 미리보기를 보여 주는 앱에서 링크가 잘 보이게 고쳤수다.", "<strong>음력 알아보기</strong> 가운데 몇 군데를 더 알기 쉽게 고쳤수다."],
  "v0.9.1": ["슈퍼생일 로고를 새로 다듬어 사이트 모양을 깔끔ᄒᆞ게 ᄒᆞ엿수다.", "검색 결과 표의 영어 항목 이름을 알기 쉽게 고쳤수다."],
  "v0.9": ["작은 화면에서도 검색 결과를 편히 읽고 살피게 고쳤수다."],
  "v0.8": ["좋은 생각이나 문제를 알려 줄 의견 링크를 달았수다."],
  "v0.7": ["고른 값을 얼른 지우곡 새로 ᄎᆞᆽ는 버튼을 더ᄒᆞ엿수다.", "음력 생일을 <code>.ics</code>로 받앙 Apple Calendar, Google Calendar, Outlook이나 다른 호환 앱에 넣을 수 이수다.", "한국어에서 <strong>생일</strong>과 <strong>생신</strong> 중 골라 쓸 수 이수다.", "브라우저에 맞춰 한국어나 영어로 열리게 ᄒᆞ엿수다.", "한국 음력의 내력과 셈법을 ᄀᆞᆯ아 주는 <strong>음력 알아보기</strong>를 열었수다."],
  "v0.6": ["휴대전화 브라우저에서 화면을 더 편하게 쓰게 고쳤수다.", "ᄎᆞᆽ은 뒤 직접 내리지 않아도 결과가 보이게 ᄒᆞ엿수다."],
  "v0.5": ["새 기능과 고친 일을 적는 <strong>고친 기록</strong>을 열었수다.", "휴대전화와 태블릿 화면에 잘 맞게 고쳤수다."],
  "v0.4": ["어떻게 운영ᄒᆞ며 무신 조건으로 쓰는지 알 수 있게 <strong>개인정보 처리방침</strong>과 <strong>이용약관</strong> 페이지를 열었수다."],
  "v0.3": ["윤ᄃᆞᆯ에 난 사람 생일도 더 잘 셈ᄒᆞ게 고쳤수다.", "쓰는 법을 바로 알아보게 화면을 새로 꾸몄수다."],
  "v0.2": ["한국 음력 생일과 그에 맞는 양력 날을 알아보는 <strong>슈퍼생일</strong> 첫 버전을 내었수다.", "처음부터 한국어와 영어로 쓸 수 이서수다.", "ᄇᆞᆰ은 화면과 어두운 화면을 고를 수 있게 ᄒᆞ엿수다."]
};

export function jejuUpdateEntries(entries) {
  return entries.map(({ version, dateIso }) => {
    const [year, month, day] = dateIso.split("-").map(Number);
    return { version, dateIso, date: formatSolar({ year, month, day }, "jje", false), items: updateNotes[version] };
  });
}

export const jejuHolidayCopy = (HOLIDAY_MIN_YEAR, HOLIDAY_MAX_YEAR) => ({
  animal: "띠", color: "빛깔",
  animals: ["쥉이", "쉐", "호랭이", "토끼", "용", "베염", "ᄆᆞᆯ", "양", "원숭이", "ᄃᆞᆨ", "개", "도새기"],
  colors: ["푸른빛", "붉은빛", "노랑", "흰빛", "검은빛"],
  title: jeju.holidaysTitle,
  intro: "한국의 멩질과 철 따라 돌아오는 풍속 스무 가지를 해마다 오는 차례대로 봅서.",
  columns: ["제주어", "한국어", "양력 날", "날짜 세는 법", "음력 날", "이야기", "공휴일이우꽈?"],
  previous: "지난해", next: "오는 해", year: "양력 해",
  yes: "예", no: "아니", unavailable: "날짜를 알 수 엇수다", month: "음력 10월",
  note: "한국 달력과 한국 표준시로 셈ᄒᆞᆸ니다. 음력 멩질은 평ᄃᆞᆯ에 들곡 윤ᄃᆞᆯ에 다시 들지 않수다.",
  publicNote: "공휴일 표시는 지금 대한민국의 분류를 따릅니다. 옛날 공휴일이나 대체공휴일은 들어가지 않수다. 섣ᄃᆞᆯ 그믐은 설 연휴에 들어갑니다.",
  range: `${HOLIDAY_MIN_YEAR}년부터 ${HOLIDAY_MAX_YEAR}년ᄁᆞ지 날짜를 셈ᄒᆞᆯ 수 이수다. 그 밖의 해는 날짜를 알 수 엇수다.`,
  hint: "멩질을 누르민 날짜 세는 법, 음력 날이영 이야기가 나옵니다.",
  sources: "달력 참고 자료", kasi: "한국천문연구원", hansik: "한식", nabil: "납일"
});

export const jejuCalendar = {
  lunarBirthday: "음력 {birthdayTerm}",
  superSaengil: jeju.appName,
  reverseMatch: "거꾸로 ᄎᆞᄌᆞᆫ 생일",
  originalInput: "적어 넣은 날",
  targetDate: jeju.targetDate,
  birthDate: "난 날",
  lunarBirthdayLabel: "음력 {birthdayTerm}",
  gregorianDate: "양력 날",
  superSaengilNote: "양력 {birthdayTerm}과 음력 {birthdayTerm}이 ᄒᆞᆫ날에 드는 슈퍼{birthdayTerm}이우다.",
  reverseNote: "고른 날과 양력·음력의 짝이 ᄀᆞᇀ은 날을 거꾸로 ᄎᆞᄌᆞᆫ 결과우다.",
  sourceNote: "출처",
  filenameBirthday: "음력-{birthdayTerm}",
  filenameReverse: "거꾸로-ᄎᆞᆽ기"
};
