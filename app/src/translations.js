import { jeju, jejuUpdateEntries } from "./translations-jje.js";
import { irish, irishUpdateEntries } from "./translations-ga.js";

export const translations = {
  ga: irish,
  jje: jeju,
  ko: {
    holidaysTitle: "음력 명절",
    holidaysDescription: "한국의 명절과 세시풍속 20가지의 양력·음력 날짜와 계산 방법을 살펴보세요.",
    appName: "슈퍼생일",
    subtitle: "Super Saengil",
    languageLabel: "언어 · Language",
    appearanceLabel: "화면 · Appearance",
    reset: "초기화",
    system: "시스템",
    light: "라이트",
    dark: "다크",
    solarTab: "양력 생일",
    enterJulian: "율리우스력 날짜로 입력",
    julianHeading: "율리우스력 날짜 입력",
    gregorianEquivalent: "그레고리력 환산 날짜",
    enterGregorian: "그레고리력 날짜로 입력",
    julianHelpLabel: "율리우스력 안내",
    julianHelp: "율리우스력은 그레고리력이 도입되기 전에 여러 나라에서 사용되던 달력입니다. 오래된 가족 기록에는 율리우스력 날짜가 사용되었을 수 있습니다.",
    julianMissing: "해, 월, 일을 입력해 주세요.",
    julianInvalid: "존재하지 않는 율리우스력 날짜입니다.",
    julianRange: "율리우스력으로는 1582년 10월 5일부터 1923년 2월 15일까지 입력할 수 있습니다.",
    chooseSolarDate: "달력에서 양력 생일 선택",
    lunarTab: "음력 생일",
    birthYear: "태어난 해",
    birthMonth: "월",
    birthDay: "일",
    yearPlaceholder: "예: 1988",
    monthPlaceholder: "예: 8",
    dayPlaceholder: "예: 18",
    lunarMonth: "음력 월",
    lunarDay: "음력 일",
    monthType: "윤달인가요?",
    regularMonth: "아니요, 평달",
    leapMonth: "예, 윤달",
    leapMonthHelp: "대부분의 음력 생일은 평달입니다. 가족 기록에 윤달이라고 적혀 있을 때만 윤달을 선택하세요.",
    check: "확인하기",
    matchingYears: "일치하는 해",
    showThrough: "2128년까지 보기",
    matchingDescription: "입력하신 생일의 음력 생일이 양력 생일과 같은 날짜가 되는 해입니다.",
    noMatchesTitle: "일치하는 해가 없습니다",
    noMatchesBody: "선택한 범위 안에서 음력 생일과 양력 생일이 같은 월일이 되는 해를 찾지 못했습니다.",
    converted: "변환된 생일",
    solarPrefix: "양력",
    lunarPrefix: "음력",
    regularSuffix: "평달",
    leapSuffix: "윤달",
    allYears: "전체 연도",
    addThrough: "2128년까지 추가",
    year: "연도",
    solarBirthday: "양력 생일",
    gregorianLunarBirthday: "해당 음력 생일",
    lunarBirthday: "음력 날짜",
    match: "일치 여부",
    matchLabel: "일치",
    noMatch: "불일치",
    missing: "해당 없음",
    expand: "더보기",
    showAll: "전체 보기",
    collapse: "접기",
    hide: "줄이기",
    footerNote: "음력 계산은 2050년까지 KARI/KASI 기준 데이터를, 이후는 한국 표준시 기준 천문 음력 규칙을 사용합니다.",
    recurrenceNoteRegular: "반복 규칙: 같은 음력 월일의 평달만 계산합니다.",
    recurrenceNoteLeap: "반복 규칙: 같은 음력 월일의 윤달만 계산합니다. 해당 연도에 그 윤달이 없으면 해당 없음으로 표시합니다.",
    missingFields: "월과 일을 입력해 주세요.",
    invalidGregorian: "존재하지 않는 양력 날짜입니다.",
    invalidLunar: "존재하지 않는 음력 날짜입니다.",
    invalidDay: "선택한 월에 없는 날짜입니다.",
    invalidLeap: "태어난 해에 선택한 윤달이 없습니다.",
    unsupportedYear: "지원하는 양력 날짜는 1582년 10월 15일부터 2128년 12월 31일까지입니다.",
    reverseUnsupportedYear: "지원 범위는 1900년부터 2127년까지입니다.",
    conversionFailure: "달력 변환에 실패했습니다. 입력값을 다시 확인해 주세요.",
    completed: "계산이 완료되었습니다.",
    passwordTitle: "비밀번호",
    unlock: "잠금 해제",
    close: "닫기",
    passwordError: "비밀번호가 올바르지 않습니다.",
    passwordPlaceholder: "비밀번호",
    searchMode: "검색 방식",
    normalSearch: "일반 검색",
    reverseSearch: "역방향 검색",
    reverseTitle: "역방향 검색",
    reverseCalendarType: "역방향 검색 날짜 종류",
    reverseSolarDescription: "이 양력 날짜에 해당하는 음력 생일 찾기",
    reverseLunarDescription: "이 음력 날짜에 해당하는 양력 생일 찾기",
    targetYear: "년",
    targetMonth: "월",
    targetDay: "일",
    reverseResultsTitle: "역방향 검색 결과",
    reverseResultsSubtitle: "양력/음력 생년월일",
    reverseMatchingDescription: "대상 날짜와 같은 양력/음력 관계가 되는 출생 연도입니다.",
    reverseYearRange: "1900년부터 대상 연도까지",
    moreYears: "+ {count}개 더",
    targetDate: "대상 날짜",
    solarBirthDate: "양력 생년월일",
    lunarBirthDate: "음력 생년월일",
    downloadCalendar: "캘린더 파일 다운로드",
    downloadTitle: "캘린더 파일 다운로드",
    downloadNameLabel: "이름",
    downloadNamePlaceholder: "이름 선택 입력",
    downloadNameHelp: "이름을 입력하면 캘린더 이벤트 제목에 함께 표시됩니다. 비워 두어도 다운로드할 수 있습니다.",
    downloadBirthdayTermLabel: "생일 또는 생신",
    downloadStartYearLabel: "시작",
    downloadEndYearLabelShort: "끝",
    downloadCountValue: "{count}개 날짜",
    downloadStartYearAria: "캘린더 파일 시작 연도",
    downloadEndYearLabel: "캘린더 파일 마지막 연도",
    downloadCreatingTitle: "캘린더 파일 생성 중",
    downloadCreatingBody: "캘린더 파일을 준비하고 있습니다…",
    downloadReadyTitle: "캘린더 파일 준비 완료",
    downloadReadyBody: "캘린더 파일을 다운로드할 수 있습니다.",
    downloadWarningCount: "대부분의 캘린더 앱은 반복 일정을 표준 양력(그레고리력) 기준으로 처리하므로, 이 ICS 파일에는 {count}개의 날짜가 각각 별도 일정으로 포함됩니다.",
    downloadWarningManual: "나중에 수정하거나 삭제하려면 각 일정을 직접 변경하거나 삭제해야 할 수 있습니다.",
    copyResults: "결과 복사",
    copied: "복사되었습니다.",
    reverseCopyHeading: "역방향 생일 조회",
    reverseCopyPrompt: "다음 정확한 날짜에 태어난 유명 인물이나 소셜 미디어 예시를 찾아줘:",
    missingReverseDates: "해당 음력 구성이 없는 해",
    iconLogo: "반짝임 로고",
    iconSearch: "검색",
    iconCheck: "일치",
    iconNo: "불일치",
    inputHelp: "생년월일을 입력하면 2128년까지의 일치 연도를 계산합니다.",
    homeDescription: "음력 생일이 양력으로 언제인지 2128년까지 확인하고, 일정 파일을 다운로드해 원하는 캘린더 앱에 추가하세요.",
    infoHeadline: "음력 생일을 <span>내 캘린더로</span>.",
    infoSubheadline: "음력 생일의 양력 날짜를 확인하고, 일정 파일을 다운로드해 평소 쓰는 캘린더 앱에 추가하세요.",
    infoCard1Title: "음력 생일 확인하기",
    infoCard1Body: "양력이나 음력 생일을 입력해 두 달력의 날짜가 어떻게 대응하는지 확인하세요.",
    infoCard2Title: "앞으로의 생일 날짜 확인하기",
    infoCard2Body: "2128년까지 음력 생일이 양력으로 언제인지 확인하고, 가족과 친구의 생일도 미리 챙기세요.",
    infoCard3Title: "캘린더에 음력 생일 추가하기",
    infoCard3Body: "음력 생일 일정을 다운로드해 Apple 캘린더, Google 캘린더, Outlook 등 호환되는 캘린더 앱에 가져오세요.",
    privacyLink: "개인정보 처리방침",
    privacyTitle: "개인정보 처리방침",
    privacyUpdated: "최종 업데이트: 2026년 8월 18일",
    privacyIntro: [
      "슈퍼생일 (Super Saengil)은 개인정보 보호를 중요하게 생각하여 설계되었습니다.",
      "슈퍼생일은 사용자 계정을 요구하지 않으며, 광고나 분석 추적기를 사용하지 않습니다. 또한 개인정보를 판매하거나 공유하지 않습니다."
    ],
    privacySections: [
      {
        title: "입력한 생일 정보",
        body: [
          "슈퍼생일에 입력하는 날짜와 기타 정보는 계산을 수행하기 위해서만 사용되며, 사용자의 기기에서 로컬로 처리됩니다.",
          "슈퍼생일 앱은 입력한 생일 또는 날짜 정보를 서버나 제3자에게 전송하거나 저장하지 않습니다."
        ]
      },
      {
        title: "기기에 저장되는 설정",
        body: [
          "슈퍼생일은 언어, 화면 모드, 마지막으로 선택한 입력 방식과 같은 작은 설정 값을 브라우저의 localStorage에 저장합니다.",
          "이 설정 값은 사용자의 브라우저 안에 보관되며, 슈퍼생일 서버로 전송되지 않습니다."
        ]
      },
      {
        title: "공유 가능한 URL",
        body: [
          "계산이 완료되면 선택한 달력 종류와 날짜가 URL의 쿼리 문자열에 포함될 수 있습니다. 이는 결과 페이지를 다시 열거나 공유할 수 있도록 하기 위한 기능입니다.",
          "해당 URL을 다른 사람에게 공유하면, 링크를 받은 사람이 URL에 포함된 날짜 값을 볼 수 있습니다."
        ]
      },
      {
        title: "기술적 요청 정보",
        body: [
          "현재 코드베이스에는 분석, 광고, 오류 모니터링, 외부 글꼴, 외부 API 호출 또는 쿠키 사용이 포함되어 있지 않습니다.",
          "다만 웹사이트가 온라인으로 호스팅되는 경우, 호스팅 제공업체는 사이트를 전송하고 보안을 유지하기 위해 IP 주소, 브라우저 정보, 요청한 페이지와 같은 기본적인 기술적 요청 정보를 처리할 수 있습니다. 슈퍼생일 앱은 이러한 정보를 행동 추적이나 광고 목적으로 사용하지 않습니다."
        ]
      },
      {
        title: "변경",
        body: [
          "향후 슈퍼생일의 개인정보 처리 방식이 변경되는 경우, 이 개인정보 처리방침을 그에 맞게 업데이트하겠습니다."
        ]
      }
    ],
    termsLink: "이용약관",
    historyLink: "음력 알아보기",
    updatesLink: "업데이트 로그",
    feedbackLink: "피드백",
    updatesTitle: "업데이트 로그",
    updatesUpdated: "최종 업데이트: 2026년 12월 30일",
    updatesIntro: "슈퍼생일의 주요 변경 사항과 개선 내역입니다.",
    historyTitle: "역사",
    historyDescription: "한국의 전통 음력의 역사와 음력의 원리를 알아보세요.",
    historySections: [
      {
        title: "한국 음력의 기원",
        kind: "section",
        body: [
          "중국에서는 적어도 기원전 1300년경부터 <a href=\"https://www.cits.net/china-travel-guide/chinese-lunar-calendar-wisdom-of-ancestors.html\" target=\"_blank\" rel=\"noopener noreferrer\">음력</a>을 사용해 왔습니다. 중국의 역법 체계는 이후 한반도로 전해졌지만, 한국에서 중국식 음력을 처음 사용하기 시작한 정확한 시기는 알 수 없습니다. 그러나 554년에는 <a href=\"https://encykorea.aks.ac.kr/Article/E0013723\" target=\"_blank\" rel=\"noopener noreferrer\">역박사가 일본에 파견될</a> 만큼 한국의 역법 지식이 이미 발전해 있었습니다. 조선 세종 때인 1442년에는 한국 천문학자들이 중국과 다른 지역의 천문 계산법을 조선의 조건에 맞게 조정해 <a href=\"https://contents.history.go.kr/mobile/nh/view.do?levelId=nh_027_0020_0020_0050_0010\" target=\"_blank\" rel=\"noopener noreferrer\">한양, 오늘날의 서울</a>을 지리적 기준으로 삼았고, 중국 기준 계산에만 의존하지 않았습니다.",
          "중국과 한국의 음력은 평년에 12개월을 두며, 각 달은 29일 또는 30일입니다. 달의 길이는 고정되어 있지 않고 달의 주기에 따라 정해집니다. 29일인 달은 소월(小月), 30일인 달은 <a href=\"https://encykorea.aks.ac.kr/Article/E0013723\" target=\"_blank\" rel=\"noopener noreferrer\">대월(大月)</a>이라고 합니다.",
        ]
      },
      {
        title: "음력과 양력의 원리",
        kind: "section",
        body: [
          "서유럽에서는 <a href=\"https://aa.usno.navy.mil/faq/calendars\" target=\"_blank\" rel=\"noopener noreferrer\">그레고리력</a>이 1582년 교황 그레고리오 13세에 의해 처음 도입되었습니다. 이 달력은 율리우스 카이사르의 이름을 딴 율리우스력을 대체했는데, 율리우스력은 태양년의 길이를 조금 길게 계산했습니다. 1582년 무렵에는 이 차이가 약 10일까지 쌓였습니다. 가톨릭 국가는 대체로 1582년부터 그레고리력을 먼저 받아들였고, 많은 개신교 국가는 훨씬 뒤에 도입했습니다. 영국과 훗날 미국이 되는 식민지들은 1752년에 그레고리력을 채택했으며, 그때에는 <a href=\"https://www.historic-uk.com/HistoryUK/HistoryofBritain/Give-us-our-eleven-days/\" target=\"_blank\" rel=\"noopener noreferrer\">11일을 건너뛰어야</a> 했습니다.",
          "달력들은 윤달과 윤일을 다르게 처리합니다. 중국과 한국의 음력은 19년에 약 7번 <a href=\"https://encykorea.aks.ac.kr/Article/E0013723\" target=\"_blank\" rel=\"noopener noreferrer\">윤달</a>을 더합니다. 윤달이 아닌 일반 달은 평달이라고 합니다. 그레고리력은 보통 4년에 한 번 2월 29일을 더하지만, 세기 연도는 <a href=\"https://aa.usno.navy.mil/faq/leap_years\" target=\"_blank\" rel=\"noopener noreferrer\">400으로 나누어떨어질 때만</a> 윤년입니다.",
          "그래서 흔히 음력이라고 부르지만, 전통 한국 달력은 엄밀히 말해 <a href=\"https://encykorea.aks.ac.kr/Article/E0013723\" target=\"_blank\" rel=\"noopener noreferrer\">태음태양력</a>입니다. 달은 달의 위상을 따르고, 윤달은 달력을 태양년과 계절에 맞추기 위해 주기적으로 더해집니다. 이 사이트에서는 이해하기 쉽도록 음력이라는 표현을 사용합니다.",
        ]
      },
      {
        title: "한국의 그레고리력 도입",
        kind: "section",
        body: [
          "조선 말기에는 고종 때의 개혁 속에서 <a href=\"https://contents.history.go.kr/id/tg_004_0070\" target=\"_blank\" rel=\"noopener noreferrer\">1896년 1월 1일</a>부터 그레고리력이 채택되었습니다. 중국은 청나라가 무너지고 중화민국이 세워진 뒤 <a href=\"https://blogs.loc.gov/law/2016/02/transition-from-the-lunar-calendar-to-the-western-calendar-under-chinese-law/\" target=\"_blank\" rel=\"noopener noreferrer\">1912년 1월 1일</a>에 그레고리력을 채택했습니다. 오늘날 중국, 홍콩, 마카오, 북한, 남한, 대만은 모두 민간 행정 목적으로 그레고리력을 사용하지만, 명절과 문화적 관습에서는 전통 태음태양력이 계속 쓰입니다.",
        ]
      },
      {
        title: "참고: 북한의 주체연호",
        kind: "note",
        body: [
          "북한은 1997년부터 김일성의 출생연도인 1912년을 주체 1년으로 삼는 주체연호도 사용했습니다. 북한 관영 매체는 2024년 10월, 주체 113년부터 주체연호 사용을 중단하고 대체로 그레고리력 연도만 사용하고 있으며, <a href=\"https://en.yna.co.kr/view/AEN20241017006100315\" target=\"_blank\" rel=\"noopener noreferrer\">연합뉴스는</a> 주체연호가 사실상 쓰이지 않게 된 것으로 보인다고 보도했습니다.",
        ]
      },
      {
        title: "슈퍼생일이란?",
        kind: "conclusion",
        body: [
          "“슈퍼생일,” 또는 “Super Birthday”는 해마다 돌아오는 양력 생일과 음력 생일이 같은 날에 겹치는 해를 가리킵니다. 예를 들어 1988년 8월 18일에 양력으로 태어난 사람은 음력 7월 7일에 태어난 것입니다. 8월 18일과 음력 7월 7일이 다시 같은 날이 되는 다음 해는 2075년이며, 이때 그 사람은 자신의 “슈퍼생일”을 기념할 수 있습니다."
        ]
      }
    ],
    updatesEntries: [
      {
        version: "v1.0.1",
        date: "2026년 12월 30일",
        dateIso: "2026-12-30",
        items: [
          "새해 福 많이 받으세요!",
          "아일랜드어 피드백 설문지를 추가했습니다.",
          "제주어 모드에서 피드백 링크를 누르면 Google 설문지의 글꼴로는 제주어가 제대로 표시되지 않을 수 있어 한국어 설문지로 연결된다는 안내가 나타납니다."
        ]
      },
      {
        version: "v1.0",
        date: "2026년 12월 21일",
        dateIso: "2026-12-21",
        items: [
          "macOS 27.3, iOS 27.3, visionOS 27.3, iPadOS 27.3의 Safari에서 적응형 다크 모드가 사용자가 선택한 라이트 모드나 다크 모드를 임의로 변경하던 문제를 수정했습니다."
        ]
      },
      {
        version: "v0.9.9",
        date: "2026년 12월 12일",
        dateIso: "2026-12-12",
        items: [
          "생일 검색 시 율리우스력으로 1582년 10월 5일부터 1923년 2월 15일까지의 날짜를 입력할 수 있도록 했습니다.",
          "브라우저에서 앱의 표시 언어를 변경할 수 없던 문제를 수정했습니다.",
          "앱에서 원하는 화면으로 더 쉽게 이동할 수 있도록 인터페이스를 다듬었습니다."
        ]
      },
      {
        version: "v0.9.8",
        date: "2026년 12월 10일",
        dateIso: "2026-12-10",
        items: [
          "아일랜드어와 제주어 지원을 추가했습니다."
        ]
      },
      {
        version: "v0.9.7",
        date: "2026년 12월 4일",
        dateIso: "2026-12-04",
        items: [
          "지원하는 가장 이른 양력 날짜를 그레고리력이 처음 시행된 1582년 10월 15일로 설정했습니다."
        ]
      },
      {
        version: "v0.9.6",
        date: "2026년 11월 26일",
        dateIso: "2026-11-26",
        items: [
          "슈퍼생일을 더 쉽고 직관적으로 사용할 수 있도록 사용자 인터페이스를 전반적으로 개편했습니다.",
          "더 쉽고 효율적으로 검색할 수 있도록 검색 경험을 개선했습니다."
        ]
      },
      {
        version: "v0.9.5",
        date: "2026년 11월 14일",
        dateIso: "2026-11-14",
        items: [
          "슈퍼생일의 목적을 더 명확하게 전달하도록 앱 문구를 다듬었습니다.",
          "화면과 요소 사이의 전환 효과를 추가해 앱을 더 부드럽고 자연스럽게 사용할 수 있도록 개선했습니다.",
          "Microsoft Edge에서 슈퍼생일을 프로그레시브 웹 앱(PWA)으로 인식할 수 있도록 사이트를 개선했습니다.",
          "태블릿에서 화면이 올바르게 표시되지 않던 문제를 수정했습니다.",
          "<strong>음력 명절</strong> 페이지에서 연도를 더 쉽게 전환할 수 있도록 개선했습니다.",
          "띠 동물과 그에 해당하는 색상에 관한 정보를 추가했습니다."
        ]
      },
      {
        version: "v0.9.4",
        date: "2026년 10월 11일",
        dateIso: "2026-10-11",
        items: [
          "한국의 음력 명절을 살펴보고 해마다 날짜가 어떻게 달라지는지 확인할 수 있는 <strong>음력 명절</strong> 페이지를 새롭게 추가했습니다.",
          "각 버전의 변경 사항을 더 쉽게 이해할 수 있도록 <strong>업데이트 로그</strong>의 설명을 명확하게 다듬고 형식을 일관되게 정리했습니다."
        ]
      },
      {
        version: "v0.9.3",
        date: "2026년 10월 2일",
        dateIso: "2026-10-02",
        items: [
          "한국어와 영어 <strong>음력 알아보기</strong> 페이지를 짧고 읽기 쉬운 섹션으로 재구성해 내용을 읽고 찾아보기 편하게 개선했습니다.",
          "양력 탭에 날짜 선택기를 추가해 달력을 일일이 넘기지 않고도 원하는 날짜를 더 쉽게 선택할 수 있도록 했습니다."
        ]
      },
      {
        version: "v0.9.2",
        date: "2026년 9월 22일",
        dateIso: "2026-09-22",
        items: [
          "브라우저 탭에서 사이트를 더 쉽게 알아볼 수 있도록 파비콘을 추가했습니다.",
          "iMessage, Discord 등 지원되는 앱에서 슈퍼생일 링크를 공유할 때 더 깔끔하게 표시되도록 링크 미리보기를 개선했습니다.",
          "<strong>음력 알아보기</strong> 페이지의 일부 내용을 더 명확하게 다듬었습니다."
        ]
      },
      {
        version: "v0.9.1",
        date: "2026년 9월 18일",
        dateIso: "2026-09-18",
        items: [
          "슈퍼생일의 로고를 새롭게 다듬어 더 깔끔하고 알아보기 쉬운 사이트 이미지를 만들었습니다.",
          "검색 결과 표의 영어 항목명을 수정해 정보를 더 쉽게 이해할 수 있도록 했습니다."
        ]
      },
      {
        version: "v0.9",
        date: "2026년 9월 6일",
        dateIso: "2026-09-06",
        items: [
          "작은 화면에서도 검색 결과를 더 쉽게 읽고 살펴볼 수 있도록 모바일 사용성을 개선했습니다."
        ]
      },
      {
        version: "v0.8",
        date: "2026년 8월 31일",
        dateIso: "2026-08-31",
        items: [
          "제안을 보내거나 문제를 알리고 향후 개선에 의견을 보탤 수 있도록 피드백 링크를 추가했습니다."
        ]
      },
      {
        version: "v0.7",
        date: "2026년 8월 29일",
        dateIso: "2026-08-29",
        items: [
          "선택한 내용을 빠르게 지우고 새 검색을 시작할 수 있도록 초기화 버튼을 추가했습니다.",
          "음력 생일을 <code>.ics</code> 파일로 다운로드해 Apple Calendar, Google Calendar, Outlook 등 호환되는 캘린더 앱으로 가져올 수 있는 기능을 추가했습니다.",
          "한국어 모드에서 <strong>생일</strong>과 <strong>생신</strong> 중 사용할 표현을 선택할 수 있는 옵션을 추가했습니다.",
          "브라우저 언어 설정에 따라 슈퍼생일이 한국어 또는 영어로 열리도록 자동 언어 감지 기능을 추가했습니다.",
          "한국 음력의 역사적 배경과 원리를 설명하는 <strong>음력 알아보기</strong> 페이지를 선보였습니다."
        ]
      },
      {
        version: "v0.6",
        date: "2026년 8월 26일",
        dateIso: "2026-08-26",
        items: [
          "모바일 브라우저에서 슈퍼생일의 화면 구성과 사용성을 개선하기 위해 추가로 조정했습니다.",
          "검색 후 결과가 자동으로 화면에 나타나도록 개선해 매번 직접 스크롤할 필요가 없도록 했습니다."
        ]
      },
      {
        version: "v0.5",
        date: "2026년 8월 22일",
        dateIso: "2026-08-22",
        items: [
          "새로운 기능과 수정 사항, 기타 개선 내용을 기록하는 <strong>업데이트 로그</strong>를 선보였습니다.",
          "휴대전화와 태블릿에 맞게 화면을 최적화해 다양한 화면 크기에서 슈퍼생일을 더 편하게 이용할 수 있도록 했습니다."
        ]
      },
      {
        version: "v0.4",
        date: "2026년 8월 18일",
        dateIso: "2026-08-18",
        items: [
          "슈퍼생일의 운영 방식과 이용 조건을 더 투명하게 안내하기 위해 별도의 <strong>개인정보 처리방침</strong>과 <strong>이용약관</strong> 페이지를 추가했습니다."
        ]
      },
      {
        version: "v0.3",
        date: "2026년 8월 5일",
        dateIso: "2026-08-05",
        items: [
          "윤달에 태어난 사람의 생일도 더 잘 처리할 수 있도록 음력 윤달 지원을 개선했습니다.",
          "더 깔끔하고 직관적으로 사용할 수 있도록 사용자 인터페이스를 새롭게 디자인했습니다."
        ]
      },
      {
        version: "v0.2",
        date: "2026년 7월 31일",
        dateIso: "2026-07-31",
        items: [
          "한국의 음력 생일과 그에 해당하는 양력 날짜를 알아볼 수 있는 핵심 기능을 담아 <strong>슈퍼생일</strong>의 첫 버전을 출시했습니다.",
          "처음부터 한국어와 영어를 모두 지원했습니다.",
          "개인의 취향에 따라 라이트 모드와 다크 모드를 전환할 수 있는 화면 설정을 추가했습니다."
        ]
      }
    ],
    termsTitle: "이용약관",
    termsUpdated: "최종 업데이트: 2026년 8월 18일",
    backToHome: "슈퍼생일로 돌아가기",
    termsIntro: [
      "슈퍼생일 (Super Saengil)에 오신 것을 환영합니다. 본 이용약관은 Super Saengil 웹사이트와 그 기능을 이용할 때 적용되는 조건을 설명합니다.",
      "Super Saengil을 이용함으로써 귀하는 본 이용약관에 동의하게 됩니다. 본 약관에 동의하지 않는 경우 사이트를 이용하지 마시기 바랍니다."
    ],
    termsSections: [
      {
        title: "1. Super Saengil 소개",
        body: [
          "Super Saengil은 양력 및 음력 생일과 관련 달력 정보를 포함한 날짜를 계산, 변환, 비교할 수 있도록 돕기 위해 설계된 무료 정보 제공 도구입니다.",
          "Super Saengil은 개인적이고 정보 제공 목적만을 위해 제공됩니다."
        ]
      },
      {
        title: "2. 정보의 정확성",
        body: [
          "저희는 Super Saengil의 계산과 정보가 정확하고 유용하도록 노력합니다. 그러나 달력 계산은 복잡할 수 있으며, 사이트가 제공하는 모든 계산, 변환, 날짜 또는 기타 결과가 항상 정확하거나 완전하거나 오류가 없다고 보장할 수는 없습니다.",
          "중요한 사항에 의존하기 전에 모든 결과를 독립적으로 확인해야 합니다. Super Saengil은 날짜의 정확성이 중대한 결과를 초래할 수 있는 법률, 금융, 의료, 정부 관련 또는 기타 목적을 위해 의존되어서는 안 됩니다."
        ]
      },
      {
        title: "3. 사이트 이용",
        body: [
          "귀하는 합법적인 개인적 및 정보 제공 목적을 위해 Super Saengil을 이용할 수 있습니다.",
          "귀하는 사이트의 운영 또는 보안을 고의로 방해하거나, 시스템에 무단 접근을 시도하거나, 사이트에 불합리한 부담을 주거나 다른 이용자의 이용 가능성을 방해하는 방식으로 자동화된 방법을 사용할 수 없습니다."
        ]
      },
      {
        title: "4. 지식재산권",
        body: [
          "Super Saengil의 명칭, 브랜딩, 디자인, 원문 텍스트, 그래픽, 소프트웨어 및 사이트의 기타 독창적 요소는 관련 지식재산권 법률에 의해 보호됩니다.",
          "본 약관은 달력 날짜, 달력 체계, 역사적 사실 또는 공공 영역에 속하거나 달리 저희의 소유 대상이 아닌 정보에 대한 소유권을 주장하지 않습니다.",
          "귀하는 Super Saengil이 생성한 결과를 본인의 개인적이고 정보 제공 목적을 위해 사용할 수 있습니다."
        ]
      },
      {
        title: "5. 보증 부인",
        body: [
          "Super Saengil은 “있는 그대로” 및 “이용 가능한 상태로” 제공됩니다.",
          "관련 법률이 허용하는 최대 범위 내에서, 저희는 사이트 또는 그 결과의 운영, 이용 가능성, 정확성, 신뢰성 또는 적합성에 관하여 명시적이든 묵시적이든 어떠한 보증도 하지 않습니다.",
          "저희는 Super Saengil이 항상 이용 가능하거나, 중단되지 않거나, 안전하거나, 오류가 없을 것이라고 보장하지 않습니다."
        ]
      },
      {
        title: "6. 책임의 제한",
        body: [
          "관련 법률이 허용하는 최대 범위 내에서, Super Saengil 및 그 소유자 또는 운영자는 Super Saengil 또는 사이트를 통해 제공되는 정보의 이용, 이용 불가 또는 이에 대한 의존으로 인해 발생하거나 이와 관련된 직접, 간접, 부수적, 결과적, 특별 또는 기타 손해나 손실에 대해 책임을 지지 않습니다.",
          "본 약관의 어떠한 내용도 관련 법률상 배제하거나 제한하는 것이 금지되는 책임을 배제하거나 제한하지 않습니다."
        ]
      },
      {
        title: "7. 제3자 링크",
        body: [
          "Super Saengil에는 때때로 제3자 웹사이트 또는 리소스로 연결되는 링크가 포함될 수 있습니다. 저희는 그러한 웹사이트를 통제하지 않으며, 그 콘텐츠, 이용 가능성, 개인정보 처리 관행 또는 기타 활동에 대해 책임을 지지 않습니다."
        ]
      },
      {
        title: "8. Super Saengil의 변경",
        body: [
          "저희는 언제든지 Super Saengil의 기능을 수정, 추가, 제거, 일시 중단 또는 중단할 수 있습니다.",
          "또한 저희는 수시로 본 이용약관을 업데이트할 수 있습니다. 업데이트하는 경우 이 페이지 상단의 “최종 업데이트” 날짜가 변경됩니다.",
          "뉴욕법상 단순히 웹사이트 이용을 계속하는 것만으로 개정된 온라인 약관에 대한 동의가 반드시 성립하는 것은 아니므로, 본 약관에 중대한 변경이 있는 경우 합리적으로 눈에 띄는 고지를 제공하겠습니다."
        ]
      },
      {
        title: "9. 개인정보",
        body: [
          "Super Saengil은 사용자 계정을 요구하지 않으며, 서비스 제공을 통해 개인정보를 의도적으로 수집, 저장 또는 추적하지 않습니다.",
          "자세한 내용은 개인정보 처리방침을 참조하시기 바랍니다."
        ]
      },
      {
        title: "10. 준거법",
        body: [
          "본 이용약관은 법률 충돌 원칙과 관계없이 뉴욕주 법률의 적용을 받습니다.",
          "법률이 허용하는 범위 내에서, 본 약관 또는 Super Saengil과 관련하여 발생하는 모든 분쟁은 뉴욕주 뉴욕시에 위치한 주 및 연방 법원의 관할에 따릅니다."
        ]
      }
    ]
  },
  en: {
    holidaysTitle: "Lunar Holidays",
    holidaysDescription: "Explore the solar and lunar dates, calendar rules, and traditions of 20 Korean holidays and observances.",
    appName: "Super Saengil",
    subtitle: "슈퍼생일",
    languageLabel: "Language · 언어",
    appearanceLabel: "Appearance · 화면",
    reset: "Reset",
    system: "System",
    light: "Light",
    dark: "Dark",
    solarTab: "Solar Birthday",
    enterJulian: "Enter as a Julian date",
    julianHeading: "Enter a Julian calendar date",
    gregorianEquivalent: "Gregorian equivalent",
    enterGregorian: "Enter as a Gregorian date instead",
    julianHelpLabel: "About the Julian calendar",
    julianHelp: "The Julian calendar was used in many countries before the adoption of the Gregorian calendar. Some historical family records may use Julian dates.",
    julianMissing: "Enter the year, month, and day.",
    julianInvalid: "Enter a valid Julian calendar date.",
    julianRange: "Enter a Julian date from October 5, 1582 through February 15, 1923.",
    chooseSolarDate: "Choose solar birthday from calendar",
    lunarTab: "Lunar Birthday",
    birthYear: "Birth year",
    birthMonth: "Month",
    birthDay: "Day",
    yearPlaceholder: "e.g. 1988",
    monthPlaceholder: "e.g. 8",
    dayPlaceholder: "e.g. 18",
    lunarMonth: "Lunar month",
    lunarDay: "Lunar day",
    monthType: "Is it a leap lunar month?",
    regularMonth: "No, regular month",
    leapMonth: "Yes, leap month",
    leapMonthHelp: "Most lunar birthdays are regular months. Choose leap month only if the family record explicitly says it was a leap lunar month.",
    check: "Check dates",
    matchingYears: "Matching years",
    showThrough: "Show Through 2128",
    matchingDescription: "These are the years when the recurring lunar birthday falls on the same Gregorian month and day as the solar birthday.",
    noMatchesTitle: "No matching years",
    noMatchesBody: "No year in the selected range has the lunar birthday and solar birthday on the same Gregorian month and day.",
    converted: "Converted birthday",
    solarPrefix: "Solar",
    lunarPrefix: "Lunar",
    regularSuffix: "regular month",
    leapSuffix: "leap month",
    allYears: "All years",
    addThrough: "Add Through 2128",
    year: "Year",
    solarBirthday: "Solar date",
    gregorianLunarBirthday: "Solar date of lunar birthday",
    lunarBirthday: "Lunar date",
    match: "Super Saengil?",
    matchLabel: "Match",
    noMatch: "No match",
    missing: "Does not exist",
    expand: "Expand",
    showAll: "Show all",
    collapse: "Collapse",
    hide: "Hide",
    footerNote: "Lunar-date calculations use KARI/KASI-standard data through 2050 and Korean Standard Time astronomical lunar-calendar rules afterward.",
    recurrenceNoteRegular: "Recurrence rule: only the same regular lunar month and day are counted.",
    recurrenceNoteLeap: "Recurrence rule: only the same leap lunar month and day are counted. Years without that leap month are shown as not existing.",
    missingFields: "Please enter a month and day.",
    invalidGregorian: "That Gregorian date does not exist.",
    invalidLunar: "That lunar date does not exist.",
    invalidDay: "That day is outside the selected month.",
    invalidLeap: "The selected leap month did not exist in the birth year.",
    unsupportedYear: "Supported solar dates are October 15, 1582 through December 31, 2128.",
    reverseUnsupportedYear: "Supported years are 1900 through 2127.",
    conversionFailure: "Calendar conversion failed. Please check the input.",
    completed: "Calculation complete.",
    passwordTitle: "Password",
    unlock: "Unlock",
    close: "Close",
    passwordError: "Incorrect password.",
    passwordPlaceholder: "Password",
    searchMode: "Search mode",
    normalSearch: "Normal search",
    reverseSearch: "Reverse search",
    reverseTitle: "Reverse Search",
    reverseCalendarType: "Reverse search date type",
    reverseSolarDescription: "Find lunar birth dates that correspond to this solar date:",
    reverseLunarDescription: "Find solar birth dates that correspond to this lunar date:",
    targetYear: "Year",
    targetMonth: "Month",
    targetDay: "Day",
    reverseResultsTitle: "Reverse birthday lookup",
    reverseResultsSubtitle: "Solar and lunar birth dates",
    reverseMatchingDescription: "These are the birth years with the matching solar/lunar date relationship.",
    reverseYearRange: "1900 through the target year",
    moreYears: "+ {count} more",
    targetDate: "Target date",
    solarBirthDate: "Solar birth date",
    lunarBirthDate: "Lunar birth date",
    downloadCalendar: "Download calendar file",
    downloadTitle: "Download calendar file",
    downloadNameLabel: "Name",
    downloadNamePlaceholder: "Optional name",
    downloadNameHelp: "Add a name to include it in the calendar event titles. You can leave this blank.",
    downloadBirthdayTermLabel: "Birthday wording",
    downloadStartYearLabel: "Start",
    downloadEndYearLabelShort: "End",
    downloadCountValue: "{count} dates",
    downloadStartYearAria: "Calendar file start year",
    downloadEndYearLabel: "Calendar file end year",
    downloadCreatingTitle: "Creating calendar file",
    downloadCreatingBody: "Preparing your calendar file…",
    downloadReadyTitle: "Calendar file ready",
    downloadReadyBody: "Your calendar file is ready to download.",
    downloadWarningCount: "Because mainstream calendar apps handle recurring dates using the standard solar Gregorian calendar, this ICS file includes {count} separate dates.",
    downloadWarningManual: "To modify or remove them later, each calendar event may need to be changed or deleted manually.",
    copyResults: "Copy results",
    copied: "Copied.",
    reverseCopyHeading: "Reverse birthday lookup",
    reverseCopyPrompt: "Find notable people born on any of these exact dates:",
    missingReverseDates: "Years where that lunar configuration does not exist",
    iconLogo: "Sparkle logo",
    iconSearch: "Search",
    iconCheck: "Match",
    iconNo: "No match",
    inputHelp: "Enter a birthday to calculate matching years through 2128.",
    homeDescription: "Find Korean lunar birthdays on the solar calendar, explore dates through 2128, and download calendar events for your favorite calendar app.",
    infoHeadline: "From the lunar calendar to <span>yours</span>.",
    infoSubheadline: "See when Korean lunar birthdays fall each year, then add them to your calendar app.",
    infoCard1Title: "Find lunar birthdays",
    infoCard1Body: "Enter a solar or lunar birthday to see how the dates correspond across both calendars.",
    infoCard2Title: "See birthdays ahead",
    infoCard2Body: "See when lunar birthdays fall on the solar calendar through 2128, making it easy to plan for yourself, family, and friends.",
    infoCard3Title: "Add lunar birthdays to your calendar",
    infoCard3Body: "Download calendar events for lunar birthdays and import them into Apple Calendar, Google Calendar, Outlook, or another compatible calendar app.",
    privacyLink: "Privacy Policy",
    privacyTitle: "Privacy Policy",
    privacyUpdated: "Last updated: August 18, 2026",
    privacyIntro: [
      "Super Saengil (슈퍼생일) is designed with privacy in mind.",
      "Super Saengil does not require an account and does not use advertising or analytics trackers. Super Saengil does not sell or share personal information."
    ],
    privacySections: [
      {
        title: "Birthday information you enter",
        body: [
          "The dates and other information you enter into Super Saengil are used only to perform calculations and are processed locally on your device.",
          "The Super Saengil app does not transmit your entered birthday or date information to a server or third party, and does not store it on a Super Saengil server."
        ]
      },
      {
        title: "Settings stored on your device",
        body: [
          "Super Saengil stores small preferences in your browser’s localStorage, such as language, appearance mode, and the last selected input mode.",
          "These preferences stay in your browser and are not sent to Super Saengil."
        ]
      },
      {
        title: "Shareable URLs",
        body: [
          "After a successful calculation, the selected calendar type and date may be included in the URL query string so the result can be reopened or shared.",
          "If you share that URL with someone else, the person receiving the link can see the date values included in the URL."
        ]
      },
      {
        title: "Technical request information",
        body: [
          "The current codebase does not include analytics, advertising, error monitoring, external fonts, external API calls, or cookies.",
          "If the website is hosted online, the hosting provider may process basic technical request information, such as IP address, browser information, and requested pages, to deliver and secure the site. The Super Saengil app does not use that information for behavioral tracking or advertising."
        ]
      },
      {
        title: "Changes",
        body: [
          "If Super Saengil’s privacy practices change in the future, this policy will be updated accordingly."
        ]
      }
    ],
    termsLink: "Terms of Use",
    historyLink: "Lunar Calendar Explained",
    updatesLink: "Update Log",
    feedbackLink: "Feedback",
    updatesTitle: "Update Log",
    updatesUpdated: "Last updated: December 30, 2026",
    updatesIntro: "A running record of major Super Saengil changes and improvements.",
    historyTitle: "History",
    historyDescription: "Explore the history of Korea’s traditional lunar calendar and how the lunar calendar works.",
    historySections: [
      {
        title: "Origins of the Korean Lunar Calendar",
        kind: "section",
        body: [
          "People in China have used <a href=\"https://www.cits.net/china-travel-guide/chinese-lunar-calendar-wisdom-of-ancestors.html\" target=\"_blank\" rel=\"noopener noreferrer\">lunar calendars</a> since at least 1300 BCE. Chinese calendrical systems eventually spread to the Korean Peninsula, although the date on which Koreans first started using the Chinese lunar calendar is unknown. However, Korean calendrical science was already so sufficiently developed by 554 CE so that a <a href=\"https://encykorea.aks.ac.kr/Article/E0013723\" target=\"_blank\" rel=\"noopener noreferrer\">calendrical scholar was sent to Japan</a>. During the Joseon Dynasty in 1442, Korean astronomers adapted earlier Chinese and other astronomical methods to Korean conditions, using <a href=\"https://contents.history.go.kr/mobile/nh/view.do?levelId=nh_027_0020_0020_0050_0010\" target=\"_blank\" rel=\"noopener noreferrer\">Hanyang, modern-day Seoul</a>, as a geographical reference rather than relying exclusively on calculations made for China.",
          "Both the Chinese and Korean lunar calendars have 12 months in a regular year, with each month containing either 29 or 30 days. Month lengths are not fixed, but rather determined by the lunar cycle. Months with 29 days are known as “small months” (소월, 小月), while months with 30 days are known as <a href=\"https://encykorea.aks.ac.kr/Article/E0013723\" target=\"_blank\" rel=\"noopener noreferrer\">“big months”</a> (대월, 大月).",
        ]
      },
      {
        title: "How Lunar and Solar Calendars Work",
        kind: "section",
        body: [
          "In Western Europe, the <a href=\"https://aa.usno.navy.mil/faq/calendars\" target=\"_blank\" rel=\"noopener noreferrer\">Gregorian solar calendar</a> was first introduced in 1582 under Pope Gregory XIII. It replaced the Julian calendar, named after Julius Caesar, which slightly overestimated the length of the solar year. By 1582, this discrepancy had accumulated to approximately 10 days. Catholic countries were generally the first to adopt the Gregorian calendar, beginning in 1582, while many Protestant countries adopted it considerably later. Great Britain and the colonies that would eventually become the United States adopted the Gregorian calendar in 1752, by which point <a href=\"https://www.historic-uk.com/HistoryUK/HistoryofBritain/Give-us-our-eleven-days/\" target=\"_blank\" rel=\"noopener noreferrer\">11 calendar days had to be omitted</a>.",
          "The calendars handle “leap” time differently. The Chinese and Korean lunar calendars add an extra “<a href=\"https://encykorea.aks.ac.kr/Article/E0013723\" target=\"_blank\" rel=\"noopener noreferrer\">leap month</a>” (윤달) approximately seven times every 19 years. Regular, non-leap months are known as “regular months” (평달). The Gregorian calendar generally adds an extra day, February 29, every four years, except that century years are not leap years unless they are <a href=\"https://aa.usno.navy.mil/faq/leap_years\" target=\"_blank\" rel=\"noopener noreferrer\">divisible by 400</a>.",
          "This means although commonly called a “lunar calendar,” the traditional Korean calendar is technically <a href=\"https://encykorea.aks.ac.kr/Article/E0013723\" target=\"_blank\" rel=\"noopener noreferrer\">lunisolar</a>: its months follow the phases of the Moon, while leap months are periodically added to keep the calendar aligned with the solar year and the seasons. We use “lunar calendar” here for ease of understanding.",
        ]
      },
      {
        title: "Korea Adopts the Gregorian Calendar",
        kind: "section",
        body: [
          "In the late Joseon Dynasty, Korea adopted the Gregorian calendar on <a href=\"https://contents.history.go.kr/id/tg_004_0070\" target=\"_blank\" rel=\"noopener noreferrer\">January 1, 1896</a>, as part of reforms under King Gojong. China adopted the Gregorian calendar on <a href=\"https://blogs.loc.gov/law/2016/02/transition-from-the-lunar-calendar-to-the-western-calendar-under-chinese-law/\" target=\"_blank\" rel=\"noopener noreferrer\">January 1, 1912</a>, following the establishment of the Republic of China and the fall of the Qing Dynasty. Today, China, Hong Kong, Macau, North Korea, South Korea, and Taiwan all use the Gregorian calendar for civil purposes, although traditional lunisolar calendars continue to be used for holidays and cultural observances.",
        ]
      },
      {
        title: "A Note on North Korea",
        kind: "note",
        body: [
          "Since 1997, North Korea also used the Juche calendar, under which 1912, the birth year of Kim Il Sung, was Juche 1. North Korean state media ceased using Juche years in October 2024 (Juche 113) and now generally use Gregorian year numbers alone, and <a href=\"https://en.yna.co.kr/view/AEN20241017006100315\" target=\"_blank\" rel=\"noopener noreferrer\">it is believed</a> that the Juche calendar has fallen into disuse.",
        ]
      },
      {
        title: "What Is a Super Saengil?",
        kind: "conclusion",
        body: [
          "A “super saengil” (슈퍼생일), or “super birthday,” describes a year in which a person’s recurring solar-calendar birthday and lunar-calendar birthday fall on the same day. For example, a person born on August 18, 1988 according to the Gregorian calendar was born on the seventh day of the seventh lunar month (음력 7월 7일). The next time that August 18 and lunar July 7 fall on the same day will be in 2075, allowing this person to celebrate their “super saengil.”"
        ]
      }
    ],
    updatesEntries: [
      {
        version: "v1.0.1",
        date: "December 30, 2026",
        dateIso: "2026-12-30",
        items: [
          "Happy New Year!",
          "Added a feedback form in Irish.",
          "Added a notice for Jeju users explaining why the feedback link opens the Korean form. Google Forms fonts may not display Jeju characters correctly."
        ]
      },
      {
        version: "v1.0",
        date: "December 21, 2026",
        dateIso: "2026-12-21",
        items: [
          "Fixed an issue where Adaptive Dark Mode could override your choice of Light Mode or Dark Mode in Safari on macOS 27.3, iOS 27.3, visionOS 27.3, and iPadOS 27.3."
        ]
      },
      {
        version: "v0.9.9",
        date: "December 12, 2026",
        dateIso: "2026-12-12",
        items: [
          "Added support for Julian calendar dates from October 5, 1582 through February 15, 1923 in birthday searches.",
          "Fixed an issue that prevented users from switching languages in the browser.",
          "Refined the interface to make Super Saengil easier to navigate."
        ]
      },
      {
        version: "v0.9.8",
        date: "December 10, 2026",
        dateIso: "2026-12-10",
        items: [
          "Added Irish and Jeju language support."
        ]
      },
      {
        version: "v0.9.7",
        date: "December 4, 2026",
        dateIso: "2026-12-04",
        items: [
          "Set the earliest supported solar calendar date to October 15, 1582, the day the Gregorian calendar first came into effect."
        ]
      },
      {
        version: "v0.9.6",
        date: "November 26, 2026",
        dateIso: "2026-11-26",
        items: [
          "Overhauled the user interface to make Super Saengil easier and more intuitive to use.",
          "Refined the search experience to make searches easier and more efficient."
        ]
      },
      {
        version: "v0.9.5",
        date: "November 14, 2026",
        dateIso: "2026-11-14",
        items: [
          "Refined the app's copy to more clearly communicate Super Saengil's mission.",
          "Added transitions between views and interface elements to make the app feel smoother and more fluid.",
          "Updated the site so Microsoft Edge recognizes Super Saengil as a Progressive Web App (PWA).",
          "Fixed visual issues affecting the app's appearance on tablets.",
          "Made it easier to switch between years on the <strong>Lunar Holidays</strong> page.",
          "Added information about zodiac animals and their associated colors."
        ]
      },
      {
        version: "v0.9.4",
        date: "October 11, 2026",
        dateIso: "2026-10-11",
        items: [
          "Added a new <strong>Lunar Holidays</strong> page for exploring Korean lunar holidays and seeing how their dates change from year to year.",
          "Refined the <strong>Update Log</strong> with clearer descriptions and more consistent formatting, making it easier to understand the changes introduced in each release."
        ]
      },
      {
        version: "v0.9.3",
        date: "October 2, 2026",
        dateIso: "2026-10-02",
        items: [
          "Reorganized the <strong>Lunar Calendar Explained</strong> page into shorter, more manageable sections, making it easier to read and navigate in both English and Korean.",
          "Added a calendar picker to the solar calendar tab, making it easier to select specific dates without navigating through the calendar manually."
        ]
      },
      {
        version: "v0.9.2",
        date: "September 22, 2026",
        dateIso: "2026-09-22",
        items: [
          "Added a favicon for improved visibility and recognition in browser tabs.",
          "Improved link previews for a cleaner appearance when sharing Super Saengil through iMessage, Discord, and other supported apps.",
          "Refined some of the content on the <strong>Lunar Calendar Explained</strong> page for greater clarity."
        ]
      },
      {
        version: "v0.9.1",
        date: "September 18, 2026",
        dateIso: "2026-09-18",
        items: [
          "Updated the Super Saengil logo to give the site a cleaner, more recognizable identity.",
          "Revised the English labels in the search results table to make the information easier to understand."
        ]
      },
      {
        version: "v0.9",
        date: "September 6, 2026",
        dateIso: "2026-09-06",
        items: [
          "Improved the mobile experience, with a particular focus on making search results easier to read and navigate on smaller screens."
        ]
      },
      {
        version: "v0.8",
        date: "August 31, 2026",
        dateIso: "2026-08-31",
        items: [
          "Added a feedback link to make it easier to share suggestions, report issues, and contribute to future improvements."
        ]
      },
      {
        version: "v0.7",
        date: "August 29, 2026",
        dateIso: "2026-08-29",
        items: [
          "Added a reset button for quickly clearing selections and starting a new search.",
          "Added the ability to download lunar birthdays as <code>.ics</code> files for importing into Apple Calendar, Google Calendar, Outlook, and other compatible calendar apps.",
          "Added an option in Korean language mode to choose between <strong>생일</strong> (saengil) and <strong>생신</strong> (saengshin), the honorific form traditionally used when referring to the birthdays of older or highly respected people.",
          "Added automatic language detection so Super Saengil opens in English or Korean based on browser language settings.",
          "Introduced the <strong>Lunar Calendar Explained</strong> page, providing historical background and an explanation of how the Korean lunar calendar works."
        ]
      },
      {
        version: "v0.6",
        date: "August 26, 2026",
        dateIso: "2026-08-26",
        items: [
          "Made additional adjustments to improve the layout and usability of Super Saengil on mobile browsers.",
          "Improved the search experience by automatically bringing search results into view, eliminating the need for manual scrolling after each search."
        ]
      },
      {
        version: "v0.5",
        date: "August 22, 2026",
        dateIso: "2026-08-22",
        items: [
          "Introduced the <strong>Update Log</strong> to provide a record of new features, fixes, and other improvements.",
          "Optimized the interface for phones and tablets, making Super Saengil more accessible across different screen sizes."
        ]
      },
      {
        version: "v0.4",
        date: "August 18, 2026",
        dateIso: "2026-08-18",
        items: [
          "Added dedicated <strong>Privacy Policy</strong> and <strong>Terms of Use</strong> pages to provide greater transparency about how Super Saengil operates and the terms under which it can be used."
        ]
      },
      {
        version: "v0.3",
        date: "August 5, 2026",
        dateIso: "2026-08-05",
        items: [
          "Improved support for lunar leap months to better accommodate birthdays that fall within these additional months.",
          "Redesigned the user interface to create a cleaner, more intuitive experience."
        ]
      },
      {
        version: "v0.2",
        date: "July 31, 2026",
        dateIso: "2026-07-31",
        items: [
          "Released the initial version of <strong>Super Saengil</strong>, introducing the core functionality for exploring Korean lunar birthdays and their corresponding solar calendar dates.",
          "Launched with full English and Korean language support.",
          "Added an appearance picker for switching between light and dark modes according to individual preferences."
        ]
      }
    ],
    termsTitle: "Terms of Use",
    termsUpdated: "Last updated: August 18, 2026",
    backToHome: "Back to Super Saengil",
    termsIntro: [
      "Welcome to 슈퍼생일 (Super Saengil). These Terms of Use describe the terms that apply when you use the Super Saengil website and its features.",
      "By using Super Saengil, you agree to these Terms of Use. If you do not agree to these terms, please do not use the site."
    ],
    termsSections: [
      {
        title: "1. About Super Saengil",
        body: [
          "Super Saengil is a free informational tool designed to help users calculate, convert, and compare dates, including solar and lunar birthdays and related calendar information.",
          "Super Saengil is provided for personal and informational purposes only."
        ]
      },
      {
        title: "2. Accuracy of Information",
        body: [
          "We try to make Super Saengil’s calculations and information accurate and useful. However, calendar calculations can be complex, and we cannot guarantee that every calculation, conversion, date, or other result provided by the site will always be accurate, complete, or error-free.",
          "You should independently verify any result before relying on it for something important. Super Saengil should not be relied upon for legal, financial, medical, governmental, or other purposes where the accuracy of a date could have significant consequences."
        ]
      },
      {
        title: "3. Use of the Site",
        body: [
          "You may use Super Saengil for lawful personal and informational purposes.",
          "You may not intentionally interfere with the operation or security of the site, attempt to gain unauthorized access to its systems, or use automated methods in a manner that places an unreasonable burden on the site or interferes with its availability to others."
        ]
      },
      {
        title: "4. Intellectual Property",
        body: [
          "The Super Saengil name, branding, design, original text, graphics, software, and other original elements of the site are protected by applicable intellectual property laws.",
          "These Terms do not claim ownership over calendar dates, calendar systems, historical facts, or other information that is in the public domain or otherwise not subject to our ownership.",
          "You may use the results generated by Super Saengil for your own personal and informational purposes."
        ]
      },
      {
        title: "5. No Warranties",
        body: [
          "Super Saengil is provided “as is” and “as available.”",
          "To the fullest extent permitted by law, we make no warranties, express or implied, regarding the operation, availability, accuracy, reliability, or suitability of the site or its results.",
          "We do not guarantee that Super Saengil will always be available, uninterrupted, secure, or free from errors."
        ]
      },
      {
        title: "6. Limitation of Liability",
        body: [
          "To the fullest extent permitted by applicable law, Super Saengil and its owner or operator will not be liable for any direct, indirect, incidental, consequential, special, or other damages or losses arising from or related to your use of, inability to use, or reliance on Super Saengil or information provided through the site.",
          "Nothing in these Terms excludes or limits liability where doing so would be prohibited by applicable law."
        ]
      },
      {
        title: "7. Third-Party Links",
        body: [
          "Super Saengil may occasionally contain links to third-party websites or resources. We do not control those websites and are not responsible for their content, availability, privacy practices, or other activities."
        ]
      },
      {
        title: "8. Changes to Super Saengil",
        body: [
          "We may modify, add to, remove, suspend, or discontinue features of Super Saengil at any time.",
          "We may also update these Terms of Use from time to time. When we do, the “Last updated” date at the top of this page will be changed.",
          "Because simply continuing to use a website does not necessarily establish acceptance of revised online terms under New York law, we will provide reasonably conspicuous notice if we make material changes to these Terms."
        ]
      },
      {
        title: "9. Privacy",
        body: [
          "Super Saengil does not require user accounts and does not intentionally collect, store, or track personal information through its service.",
          "For more information, please see our Privacy Policy."
        ]
      },
      {
        title: "10. Governing Law",
        body: [
          "These Terms of Use are governed by the laws of the State of New York, without regard to its conflict-of-law principles.",
          "To the extent permitted by law, any dispute arising from or relating to these Terms or Super Saengil will be subject to the jurisdiction of the state and federal courts located in New York, New York."
        ]
      }
    ]
  }
};

translations.ga.updatesEntries = irishUpdateEntries(translations.en.updatesEntries);

translations.jje.updatesEntries = jejuUpdateEntries(translations.ko.updatesEntries);
