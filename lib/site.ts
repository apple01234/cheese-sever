export const NAV = [
  { href: "/", label: "홈" },
  { href: "/contents/", label: "컨텐츠" },
  { href: "/info/", label: "서버 정보" },
  { href: "/contact/", label: "문의" },
] as const;

export const SECTIONS = [
  { href: "/contents/", title: "2기 계획", desc: "치즈서버 2기에서 즐길 컨텐츠", emoji: "🌾" },
  { href: "/info/", title: "서버 정보", desc: "서버 사양 및 서버 개발 과정", emoji: "🖥️" },
  { href: "/donate/", title: "서버 후원", desc: "컨텐츠들을 개발하기 위하여 투자를 받고있습니다.", emoji: "💛" },
  { href: "/rules/", title: "서버 규칙", desc: "치즈서버 및 디스코드에서의 규칙입니다.", emoji: "📜" },
  { href: "/system/", title: "게임 내 후원 시스템", desc: "시청자 치즈후원 API를 연결방법.", emoji: "🔗" },
  { href: "/credits/", title: "갈려나간 사람들", desc: "치즈서버 개발에 참여한 사람들 명단", emoji: "⚙️" },
] as const;

/**
 * 이스터에그: 페이지마다 민준님 프로필을 그림판으로 점점 쌔지게 그린 그림이 하나씩 숨어 있습니다.
 * (기존 사이트의 페이지-그림 순서를 그대로 유지)
 */
export const MINJUN_BY_PATH: Record<string, number> = {
  "/": 1,
  "/contents/": 2,
  "/info/": 3,
  "/donate/": 4,
  "/rules/": 5,
  "/system/": 6,
  "/contact/": 7,
  "/credits/": 8,
};

export const DEV_EMAIL = "callas0729@gmail.com";
export const WEB_DEV_CHANNEL = "https://chzzk.naver.com/92f30e48095da7fd246e791084030e12";
