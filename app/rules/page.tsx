import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";

export const metadata: Metadata = { title: "서버 규칙" };

type Rule = { text: string; penalty?: string; note?: string };

const CHAT_RULES: Rule[] = [
  { text: "디스코드 닉네임을 방송닉으로 변경 해주세요." },
  { text: "디스코드 📃ㅣ소개방 채널에서 양식에 따라서 써주세요." },
  { text: "타인에게 불쾌감을 줄 수 있는 모든 언어 및 행동은 금지합니다.", penalty: "경고 1회" },
  { text: "분란을 야기할 수 있는 모든 정치적ㆍ종교적ㆍ사회적 및 차별적인 발언은 금지합니다.", penalty: "경고 1회" },
  { text: "분쟁은 피해자와의 합의 여부와 관계없이 경고 1회를 부여합니다.", penalty: "경고 1회" },
  { text: "타 유저의 분쟁에 개입할 경우에도 경고가 부여되며, 분쟁 유저 및 개입한 유저에게 경고 1회를 부여합니다.", penalty: "경고 1회" },
  { text: "채팅창에 단타 도배 및 특정 단어를 반복해서 올리는 것을 금지합니다.", penalty: "경고 1회" },
  {
    text: "운영자ㆍ관리자 비하를 전적으로 금지하며, 공개적으로 서버 불만을 표하는 것 또한 전적으로 금지합니다.",
    penalty: "경고 1회",
    note: "이를 어길 시 디스코드 [제재 내용] 박제",
  },
  { text: "성드립 및 패드립은 절대 용납하지 않습니다.", penalty: "즉시 서버추방" },
  { text: "타 서버를 언급하는 행위는 전적으로 금지하며, 스트리머의 경우 방송의 홍보 또한 금지합니다.", penalty: "경고 1회" },
  { text: "채팅으로 대화 시 상호간 존칭 사용을 필수로 합니다.", penalty: "경고 1회" },
  { text: "문의사항 발생 시 문의 게시판을 이용하며, 채팅으로 운영자 및 관리자를 직접 찾는 행위는 금지합니다." },
  { text: "거부의사가 있음에도 불구하고 괴롭히는 행위는 금지입니다.", penalty: "즉시 서버추방" },
];

const GAME_RULES: Rule[] = [
  { text: "거부의사가 있음에도 불구하고 괴롭히는 행위는 금지입니다.", penalty: "즉시 서버추방" },
  {
    text: "악의적인 목적으로 타인에게 손실을 주지 않습니다.",
    penalty: "경고 1회",
    note: "거래는 디스코드를 통하여 하며 거래가 끝나도 작성내용을 지우거나 수정하지 않습니다.",
  },
  { text: "화로와 퇴비통을 제외한 모든 자동화 공장 및 회로는 금지합니다. (단, 깔대기는 1인당 3개)", penalty: "경고 1회" },
  { text: "안정적인 서버 상태를 유지하기 위해 몬스터팜 이용을 금지합니다.", penalty: "경고 1회" },
  { text: "흐르는 물, 용암 등 흐르는 액체는 금지합니다.", penalty: "경고 1회" },
  { text: "디스코드 및 치즈서버 내 닉네임은 동일해야합니다." },
  { text: "운영자 및 관리자는 절대 개인의 호출에 응하지 않습니다." },
  { text: "서버 내 버그 및 모든 문제ㆍ문의사항은 스크린샷과 함께 서버 📣ㅣ고객센터 채널에서 문의해야 합니다." },
  {
    text: "갑바 및 도구를 빌려주거나 양도하는 행위를 금지합니다. (도움이 필요할 경우 도구 주인이 직접 도와준다!)",
    penalty: "경고 1회",
  },
  { text: "야생에서 건축 및 농사는 약탈, 테러를 당해도 보상해 드릴 수 없습니다." },
  { text: "농작지는 2층 까지 가능 합니다." },
  { text: "농작 경작지는 한청크당 40개로 제한합니다.", penalty: "40개 이상 설치 시 경고 1회" },
  { text: "토지 구매는 한명당 하나 입니다." },
];

function Badge({ penalty }: { penalty: string }) {
  const severe = penalty.includes("추방");
  return (
    <span
      className={`shrink-0 self-start rounded-md px-2.5 py-1 text-xs font-bold whitespace-nowrap ${
        severe ? "bg-red-500/15 text-red-300 ring-1 ring-red-400/40" : "bg-cheese/10 text-cheese ring-1 ring-cheese/30"
      }`}
    >
      {penalty}
    </span>
  );
}

function RuleList({ id, title, desc, rules }: { id: string; title: string; desc: string; rules: Rule[] }) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="font-display text-3xl text-cheese md:text-4xl">{title}</h2>
      <p className="mt-2 text-cheese-soft/60">{desc}</p>
      <ol className="mt-8 grid gap-3">
        {rules.map((r, i) => (
          <li key={i} className="card flex gap-4 p-5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cheese font-mono text-sm font-bold text-ink">
              {i + 1}
            </span>
            <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
              <div>
                <p className="text-cheese-soft">{r.text}</p>
                {r.note && <p className="mt-1 text-sm text-cheese-soft/55">└ {r.note}</p>}
              </div>
              {r.penalty && <Badge penalty={r.penalty} />}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function RulesPage() {
  return (
    <>
      <PageHero eyebrow="RULES" title="치즈 서버 규칙" subtitle="치즈서버 및 디스코드에서의 규칙입니다." />
      <Section className="space-y-20">
        <RuleList
          id="chat"
          title="디스코드 및 인게임 채팅"
          desc="음성챗 포함 · 이를 어길시 경고 1회 및 추방"
          rules={CHAT_RULES}
        />
        <RuleList id="game" title="게임 내 행동 규정" desc="모두가 즐거운 서버를 위해 지켜주세요." rules={GAME_RULES} />
      </Section>
    </>
  );
}
