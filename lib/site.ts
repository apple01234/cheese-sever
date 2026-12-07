export const SITE = {
  name: "치즈서버2",
  shortName: "치즈서버",
  seasonBadge: "시즌 2 준비중 · 무모드 바닐라",
  heroTitleTop: "치즈서버에",
  heroTitleBottom: "오신 것을 환영합니다",
  heroDesc:
    "RPG 중심이었던 시즌 1의 아쉬움을 채워, 농사와 RPG를 하나로 융합한 스트리머 마인크래프트 서버 시즌 2를 준비했습니다.",
  version: "1.20.4",
  modeLabel: "무모드 접속",
  genreLabel: "농사 × RPG",
  devEmail: "callas0729@gmail.com",
  webDevChannel: "https://chzzk.naver.com/92f30e48095da7fd246e791084030e12",
} as const;

export const DEV_EMAIL = SITE.devEmail;
export const WEB_DEV_CHANNEL = SITE.webDevChannel;

export const NAV = [
  { href: "/", label: "홈" },
  { href: "/contents/", label: "컨텐츠" },
  { href: "/info/", label: "서버 정보" },
  { href: "/system/", label: "후원 연동" },
  { href: "/rules/", label: "규칙" },
  { href: "/donate/", label: "후원자" },
  { href: "/credits/", label: "제작진" },
  { href: "/contact/", label: "문의" },
] as const;

export const SECTIONS = [
  {
    href: "/contents/",
    tag: "컨텐츠",
    title: "2기 계획",
    desc: "농사·RPG·코스튬·펫까지 치즈서버 2기에서 즐길 핵심 컨텐츠",
    accent: "gold",
  },
  {
    href: "/info/",
    tag: "사양·일정",
    title: "서버 정보",
    desc: "마크 1.20.4 서버 사양, 런처 화면 및 개발 소식",
    accent: "cyan",
  },
  {
    href: "/system/",
    tag: "연동 가이드",
    title: "게임 내 후원 시스템",
    desc: "치지직·아프리카 시청자 후원 API 명령어 바로 만들기",
    accent: "emerald",
  },
  {
    href: "/rules/",
    tag: "필독 수칙",
    title: "서버 규칙",
    desc: "디스코드 채팅 및 인게임 행동 규정 검색·확인",
    accent: "rose",
  },
  {
    href: "/donate/",
    tag: "명예의 전당",
    title: "서버 후원",
    desc: "치즈서버 컨텐츠 개발에 함께해 주신 후원자분들",
    accent: "gold",
  },
  {
    href: "/credits/",
    tag: "개발진",
    title: "갈려나간 사람들",
    desc: "치즈서버와 웹사이트 개발에 참여한 사람들 명단",
    accent: "cyan",
  },
] as const;

export const SEASON_NOTICES = [
  {
    tag: "핵심 안내",
    title: "별도 모드 설치 없이 마인크래프트 1.20.4로 바로 접속",
    detail: "모드 부담을 덜어 누구나 가볍게 농사와 RPG를 함께 즐길 수 있도록 구성했습니다.",
    isExample: false,
  },
  {
    tag: "예시 · 일정",
    title: "[예시] 치즈서버 시즌 2 오픈 일정 및 화이트리스트 안내",
    detail: "[예시] 정확한 오픈 날짜와 디스코드 입장 공지는 추후 확정되면 이 자리에 업데이트됩니다.",
    isExample: true,
  },
  {
    tag: "예시 · 패치",
    title: "[예시] 계절 작물 밸런스 및 코스튬 뽑기 라인업 공개 예정",
    detail: "[예시] 시즌 문구와 일정은 새 시즌 확정에 맞춰 언제든 바로 교체할 수 있어요.",
    isExample: true,
  },
] as const;

export type MinjunEntry = {
  stage: number;
  path: string;
  pageName: string;
  title: string;
  hint: string;
  comment: string;
  src: string;
};

/**
 * 이스터에그: 페이지마다 민준님 프로필을 그림판으로 점점 쌔지게 그린 그림이 하나씩 숨어 있습니다.
 * 기존 사이트의 페이지-그림 순서를 그대로 유지합니다.
 */
export const MINJUN_CODEX: MinjunEntry[] = [
  {
    stage: 1,
    path: "/",
    pageName: "홈",
    title: "태초의 민준",
    hint: "홈 화면 하단에 조용히 자리 잡고 있어요.",
    comment: "아직은 평범해 보이는 시작 단계.",
    src: "/images/minjun.png",
  },
  {
    stage: 2,
    path: "/contents/",
    pageName: "컨텐츠",
    title: "각성의 조짐",
    hint: "컨텐츠 소개 화면 하단을 살펴보세요.",
    comment: "슬슬 그림판 선이 강렬해지기 시작합니다.",
    src: "/images/minjun2.png",
  },
  {
    stage: 3,
    path: "/info/",
    pageName: "서버 정보",
    title: "오버클럭 민준",
    hint: "서버 정보 화면 하단에 숨어 있어요.",
    comment: "라이젠 5800X의 기운을 흡수한 모습.",
    src: "/images/minjun3.png",
  },
  {
    stage: 4,
    path: "/donate/",
    pageName: "서버 후원",
    title: "황금 오라 민준",
    hint: "서버 후원자 명단 화면 하단에서 발견할 수 있어요.",
    comment: "후원의 힘으로 전투력이 급상승했습니다.",
    src: "/images/minjun4.png",
  },
  {
    stage: 5,
    path: "/rules/",
    pageName: "서버 규칙",
    title: "질서의 수호자",
    hint: "서버 규칙 화면 하단에 숨어 있어요.",
    comment: "규칙을 어기면 바로 찾아올 것 같은 눈빛.",
    src: "/images/minjun5.png",
  },
  {
    stage: 6,
    path: "/system/",
    pageName: "후원 연동",
    title: "API 폭주 민준",
    hint: "게임 내 후원 시스템 화면 하단을 확인해 보세요.",
    comment: "치지직과 아프리카 데이터가 몸을 감싸고 있습니다.",
    src: "/images/minjun6.png",
  },
  {
    stage: 7,
    path: "/contact/",
    pageName: "문의",
    title: "초월체 민준",
    hint: "문의 화면 하단에 강림해 있어요.",
    comment: "이미 평범한 개발자의 영역을 넘어섰습니다.",
    src: "/images/minjun7.png",
  },
  {
    stage: 8,
    path: "/credits/",
    pageName: "갈려나간 사람들",
    title: "최종 진화 · 갈려나간 민준",
    hint: "갈려나간 사람들 화면 하단에서 마지막 형태를 만날 수 있어요.",
    comment: "모든 서버 개발을 마치고 도달한 궁극의 형태.",
    src: "/images/minjun8.png",
  },
];

export const MINJUN_BY_PATH: Record<string, number> = Object.fromEntries(
  MINJUN_CODEX.map((item) => [item.path, item.stage]),
);
