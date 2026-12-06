# 치즈서버2 웹페이지

스트리머 마크(마인크래프트) 서버인 "치즈서버2"가 출시되기전
플래이하는 유저분들이 치즈서버에 대해 더 잘알수있도록 '웹페이지' 형식으로
치즈서버의 정보를 전달하였습니다.

웹페이지의 메인페이지는 크게
[ 1)2기 계획 2)서버 정보 3)서버 후원자 4)서버 규칙 5)게임 내 후원 시스템 6)갈려나간 사람들 ] 이렇게 구성되있습니다.

메뉴 항목은
[ 1)홈 2)컨텐츠 3)서버정보 4)문의 ] 이렇게 되어있습니다.
서버는 "netlify"를 이용하였습니다.

이스터에그(?) 같은것이 웹페이지에 숨겨져 있는데
치즈서버 개발자 분의 디스코드 프로필 사진을 그림판으로 점점 쌔지게 그려
재미를 주었습니다. (페이지 하단 그림에 마우스를 올려보세요)

## 기술 스택

- **Next.js 16** (App Router, 정적 export) + **React 19** + **TypeScript**
- **Tailwind CSS v4**
- **WebGL** — three.js + React Three Fiber 로 만든 3D 복셀 치즈 (메인 히어로, 클릭하면 회전)

## 개발

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # out/ 폴더에 정적 사이트 생성
npm run lint
```

## 배포 (Netlify)

`netlify.toml` 에 설정되어 있어 저장소만 연결하면 됩니다.

- Build command: `npm run build`
- Publish directory: `out`

예전 주소(`contents.html` 등)는 `public/_redirects` 로 새 주소에 연결됩니다.

## 페이지 구조

| 경로 | 내용 | 예전 파일 |
| --- | --- | --- |
| `/` | 홈 | index.html |
| `/contents/` | 2기 계획 (농사·RPG·코스튬·펫) | contents.html |
| `/info/` | 서버 정보 | generic.html |
| `/donate/` | 서버 후원자 | donate.html |
| `/rules/` | 서버 규칙 | rules.html |
| `/system/` | 게임 내 후원 시스템 | system.html |
| `/credits/` | 갈려나간 사람들 | gargar.html |
| `/contact/` | 문의 | elements.html |
