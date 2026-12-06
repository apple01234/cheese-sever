"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { MINJUN_BY_PATH } from "@/lib/site";

/** 페이지마다 점점 쌔지는 민준님 그림판 이스터에그 */
export default function MinjunEgg() {
  const pathname = usePathname();
  const key = pathname.endsWith("/") ? pathname : `${pathname}/`;
  const n = MINJUN_BY_PATH[pathname] ?? MINJUN_BY_PATH[key] ?? 1;
  const src = n === 1 ? "/images/minjun.png" : `/images/minjun${n}.png`;

  return (
    <figure className="group relative mx-auto w-40 md:mx-0">
      <div className="pixel-border overflow-hidden rounded-md bg-white transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105">
        <Image
          src={src}
          alt={`민준님 그림판 초상화 ${n}단계`}
          width={160}
          height={160}
          className="h-40 w-40 object-contain [image-rendering:pixelated]"
        />
      </div>
      <figcaption className="mt-4 text-center font-hand text-sm text-cheese/70 opacity-0 transition-opacity group-hover:opacity-100">
        민준님 진화 {n} / 8
      </figcaption>
    </figure>
  );
}
