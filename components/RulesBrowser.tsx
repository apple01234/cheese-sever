"use client";

import { useMemo, useState } from "react";

export type Rule = {
  id: string;
  category: "chat" | "game";
  num: number;
  text: string;
  penalty?: string;
  note?: string;
};

const CHAT_RULES: Rule[] = [
  { id: "c1", category: "chat", num: 1, text: "디스코드 닉네임을 방송닉으로 변경 해주세요." },
  { id: "c2", category: "chat", num: 2, text: "디스코드 📃ㅣ소개방 채널에서 양식에 따라서 써주세요." },
  { id: "c3", category: "chat", num: 3, text: "타인에게 불쾌감을 줄 수 있는 모든 언어 및 행동은 금지합니다.", penalty: "경고 1회" },
  { id: "c4", category: "chat", num: 4, text: "분란을 야기할 수 있는 모든 정치적ㆍ종교적ㆍ사회적 및 차별적인 발언은 금지합니다.", penalty: "경고 1회" },
  { id: "c5", category: "chat", num: 5, text: "분쟁은 피해자와의 합의 여부와 관계없이 경고 1회를 부여합니다.", penalty: "경고 1회" },
  { id: "c6", category: "chat", num: 6, text: "타 유저의 분쟁에 개입할 경우에도 경고가 부여되며, 분쟁 유저 및 개입한 유저에게 경고 1회를 부여합니다.", penalty: "경고 1회" },
  { id: "c7", category: "chat", num: 7, text: "채팅창에 단타 도배 및 특정 단어를 반복해서 올리는 것을 금지합니다.", penalty: "경고 1회" },
  {
    id: "c8",
    category: "chat",
    num: 8,
    text: "운영자ㆍ관리자 비하를 전적으로 금지하며, 공개적으로 서버 불만을 표하는 것 또한 전적으로 금지합니다.",
    penalty: "경고 1회",
    note: "이를 어길 시 디스코드 [제재 내용] 박제",
  },
  { id: "c9", category: "chat", num: 9, text: "성드립 및 패드립은 절대 용납하지 않습니다.", penalty: "즉시 서버추방" },
  { id: "c10", category: "chat", num: 10, text: "타 서버를 언급하는 행위는 전적으로 금지하며, 스트리머의 경우 방송의 홍보 또한 금지합니다.", penalty: "경고 1회" },
  { id: "c11", category: "chat", num: 11, text: "채팅으로 대화 시 상호간 존칭 사용을 필수로 합니다.", penalty: "경고 1회" },
  { id: "c12", category: "chat", num: 12, text: "문의사항 발생 시 문의 게시판을 이용하며, 채팅으로 운영자 및 관리자를 직접 찾는 행위는 금지합니다." },
  { id: "c13", category: "chat", num: 13, text: "거부의사가 있음에도 불구하고 괴롭히는 행위는 금지입니다.", penalty: "즉시 서버추방" },
];

const GAME_RULES: Rule[] = [
  { id: "g1", category: "game", num: 1, text: "거부의사가 있음에도 불구하고 괴롭히는 행위는 금지입니다.", penalty: "즉시 서버추방" },
  {
    id: "g2",
    category: "game",
    num: 2,
    text: "악의적인 목적으로 타인에게 손실을 주지 않습니다.",
    penalty: "경고 1회",
    note: "거래는 디스코드를 통하여 하며 거래가 끝나도 작성내용을 지우거나 수정하지 않습니다.",
  },
  { id: "g3", category: "game", num: 3, text: "화로와 퇴비통을 제외한 모든 자동화 공장 및 회로는 금지합니다. (단, 깔대기는 1인당 3개)", penalty: "경고 1회" },
  { id: "g4", category: "game", num: 4, text: "안정적인 서버 상태를 유지하기 위해 몬스터팜 이용을 금지합니다.", penalty: "경고 1회" },
  { id: "g5", category: "game", num: 5, text: "흐르는 물, 용암 등 흐르는 액체는 금지합니다.", penalty: "경고 1회" },
  { id: "g6", category: "game", num: 6, text: "디스코드 및 치즈서버 내 닉네임은 동일해야합니다." },
  { id: "g7", category: "game", num: 7, text: "운영자 및 관리자는 절대 개인의 호출에 응하지 않습니다." },
  { id: "g8", category: "game", num: 8, text: "서버 내 버그 및 모든 문제ㆍ문의사항은 스크린샷과 함께 서버 📣ㅣ고객센터 채널에서 문의해야 합니다." },
  {
    id: "g9",
    category: "game",
    num: 9,
    text: "갑바 및 도구를 빌려주거나 양도하는 행위를 금지합니다. (도움이 필요할 경우 도구 주인이 직접 도와준다!)",
    penalty: "경고 1회",
  },
  { id: "g10", category: "game", num: 10, text: "야생에서 건축 및 농사는 약탈, 테러를 당해도 보상해 드릴 수 없습니다." },
  { id: "g11", category: "game", num: 11, text: "농작지는 2층 까지 가능 합니다." },
  { id: "g12", category: "game", num: 12, text: "농작 경작지는 한청크당 40개로 제한합니다.", penalty: "40개 이상 설치 시 경고 1회" },
  { id: "g13", category: "game", num: 13, text: "토지 구매는 한명당 하나 입니다." },
];

const ALL_RULES = [...CHAT_RULES, ...GAME_RULES];

type CategoryFilter = "all" | "chat" | "game";
type PenaltyFilter = "all" | "ban" | "warn" | "info";

function getPenaltyKind(penalty?: string): Exclude<PenaltyFilter, "all"> {
  if (!penalty) return "info";
  if (penalty.includes("추방")) return "ban";
  return "warn";
}

function PenaltyBadge({ penalty }: { penalty: string }) {
  const severe = penalty.includes("추방");
  return (
    <span
      className={`shrink-0 self-start rounded-lg px-2.5 py-1 text-xs font-extrabold whitespace-nowrap ${
        severe
          ? "bg-danger/15 text-danger ring-1 ring-danger/45"
          : "bg-cheese/12 text-cheese ring-1 ring-cheese/35"
      }`}
    >
      {penalty}
    </span>
  );
}

export default function RulesBrowser() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [penaltyFilter, setPenaltyFilter] = useState<PenaltyFilter>("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_RULES.filter((r) => {
      if (category !== "all" && r.category !== category) return false;
      if (penaltyFilter !== "all" && getPenaltyKind(r.penalty) !== penaltyFilter) return false;
      if (!q) return true;
      const hay = `${r.text} ${r.note ?? ""} ${r.penalty ?? ""}`.toLowerCase();
      return hay.includes(q);
    });
  }, [query, category, penaltyFilter]);

  const chatList = filtered.filter((r) => r.category === "chat");
  const gameList = filtered.filter((r) => r.category === "game");

  const resetAll = () => {
    setQuery("");
    setCategory("all");
    setPenaltyFilter("all");
  };

  const hasFilters = query.trim() !== "" || category !== "all" || penaltyFilter !== "all";

  return (
    <div className="space-y-10">
      {/* 검색 & 필터 HUD 패널 */}
      <div className="hud-panel p-5 sm:p-7">
        <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <label htmlFor="rules-search" className="mb-2 block text-xs font-extrabold text-cheese">
              규칙 키워드 검색
            </label>
            <input
              id="rules-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="예: 도배, 깔대기, 농작지, 거래, 닉네임"
              className="w-full rounded-xl border border-line bg-ink px-4 py-3 text-sm text-paper placeholder:text-muted/60 focus:border-cheese focus:outline-none"
            />
          </div>

          <div className="space-y-4">
            <div>
              <p className="mb-2 text-xs font-extrabold text-muted">규칙 분류</p>
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="규칙 분류">
                {[
                  { id: "all", label: `전체 (${ALL_RULES.length})` },
                  { id: "chat", label: `디스코드·채팅 (${CHAT_RULES.length})` },
                  { id: "game", label: `인게임 행동 (${GAME_RULES.length})` },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={category === tab.id}
                    onClick={() => setCategory(tab.id as CategoryFilter)}
                    className={`rounded-xl border px-3.5 py-2 text-xs font-extrabold transition ${
                      category === tab.id
                        ? "border-cheese bg-cheese text-ink"
                        : "border-line bg-ink text-paper/80 hover:border-cheese/45 hover:text-cheese"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-extrabold text-muted">제재 수위</p>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: "all", label: "전체", activeClass: "border-paper bg-paper text-ink" },
                  { id: "ban", label: "즉시 추방", activeClass: "border-danger bg-danger text-paper" },
                  { id: "warn", label: "경고 1회", activeClass: "border-cheese bg-cheese text-ink" },
                  { id: "info", label: "일반 안내", activeClass: "border-sky bg-sky text-ink" },
                ].map((pill) => (
                  <button
                    key={pill.id}
                    type="button"
                    aria-pressed={penaltyFilter === pill.id}
                    onClick={() => setPenaltyFilter(pill.id as PenaltyFilter)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                      penaltyFilter === pill.id
                        ? pill.activeClass
                        : "border-line bg-ink text-muted hover:border-paper/40 hover:text-paper"
                    }`}
                  >
                    {pill.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4 text-xs">
          <p className="font-semibold text-paper/85">
            검색 결과: <strong className="text-cheese">{filtered.length}개</strong> / 전체 {ALL_RULES.length}개
          </p>
          {hasFilters && (
            <button
              type="button"
              onClick={resetAll}
              className="rounded-lg border border-cheese/35 bg-cheese/10 px-3 py-1 font-bold text-cheese transition hover:bg-cheese hover:text-ink"
            >
              필터 초기화
            </button>
          )}
        </div>
      </div>

      {/* 결과 목록 */}
      {filtered.length === 0 ? (
        <div className="hud-panel-soft p-10 text-center">
          <p className="font-display text-2xl text-cheese">일치하는 규칙이 없어요</p>
          <p className="mt-2 text-sm text-muted">
            검색어를 조금 줄이거나 분류·제재 필터를 초기화해 보세요.
          </p>
          <button type="button" onClick={resetAll} className="btn-game mt-6">
            필터 초기화
          </button>
        </div>
      ) : (
        <div className="space-y-14">
          {chatList.length > 0 && (
            <section id="chat" className="scroll-mt-24">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <span className="hud-tag">채팅 · 커뮤니티</span>
                  <h2 className="mt-2 font-display text-3xl text-paper">디스코드 및 인게임 채팅</h2>
                </div>
                <p className="text-xs font-semibold text-muted">음성챗 포함 · 위반 시 경고 1회 및 추방</p>
              </div>
              <ol className="mt-6 grid gap-3">
                {chatList.map((r) => {
                  const severe = r.penalty?.includes("추방");
                  return (
                    <li
                      key={r.id}
                      className={`hud-panel-soft relative flex gap-4 overflow-hidden p-5 ${
                        severe ? "border-danger/40" : ""
                      }`}
                    >
                      {severe && <span className="absolute inset-y-0 left-0 w-1 bg-danger" aria-hidden />}
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cheese font-mono text-sm font-extrabold text-ink">
                        {r.num}
                      </span>
                      <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                        <div>
                          <p className="text-paper/95">{r.text}</p>
                          {r.note && <p className="mt-1.5 text-sm text-muted">└ {r.note}</p>}
                        </div>
                        {r.penalty && <PenaltyBadge penalty={r.penalty} />}
                      </div>
                    </li>
                  );
                })}
              </ol>
            </section>
          )}

          {gameList.length > 0 && (
            <section id="game" className="scroll-mt-24">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <span className="hud-tag">인게임 플레이</span>
                  <h2 className="mt-2 font-display text-3xl text-paper">게임 내 행동 규정</h2>
                </div>
                <p className="text-xs font-semibold text-muted">모두가 즐거운 서버를 위해 꼭 지켜 주세요</p>
              </div>
              <ol className="mt-6 grid gap-3">
                {gameList.map((r) => {
                  const severe = r.penalty?.includes("추방");
                  return (
                    <li
                      key={r.id}
                      className={`hud-panel-soft relative flex gap-4 overflow-hidden p-5 ${
                        severe ? "border-danger/40" : ""
                      }`}
                    >
                      {severe && <span className="absolute inset-y-0 left-0 w-1 bg-danger" aria-hidden />}
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky font-mono text-sm font-extrabold text-ink">
                        {r.num}
                      </span>
                      <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                        <div>
                          <p className="text-paper/95">{r.text}</p>
                          {r.note && <p className="mt-1.5 text-sm text-muted">└ {r.note}</p>}
                        </div>
                        {r.penalty && <PenaltyBadge penalty={r.penalty} />}
                      </div>
                    </li>
                  );
                })}
              </ol>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
