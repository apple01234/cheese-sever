import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="cheese-holes flex min-h-[80svh] flex-col items-center justify-center px-5 pt-24 text-center">
      <Image src="/images/cheese.png" alt="" width={140} height={133} className="animate-float" />
      <h1 className="mt-8 font-display text-5xl text-cheese">404</h1>
      <p className="mt-3 text-lg text-cheese-soft/70">누가 이 페이지를 먹어버렸어요... 🧀</p>
      <Link href="/" className="btn mt-8">홈으로</Link>
    </section>
  );
}
