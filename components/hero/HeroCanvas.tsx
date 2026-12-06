"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useSyncExternalStore } from "react";

function Fallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <Image src="/images/cheese.png" alt="" width={260} height={248} className="animate-float drop-shadow-[0_20px_40px_rgba(255,180,0,0.35)]" priority />
    </div>
  );
}

const CheeseScene = dynamic(() => import("./CheeseScene"), {
  ssr: false,
  loading: Fallback,
});

let webglCache: boolean | null = null;
function hasWebGL() {
  if (webglCache === null) {
    try {
      const c = document.createElement("canvas");
      webglCache = !!(c.getContext("webgl2") || c.getContext("webgl"));
    } catch {
      webglCache = false;
    }
  }
  return webglCache;
}
const noop = () => () => {};

/** WebGL 지원 시 3D 복셀 치즈, 아니면 치즈 이미지 */
export default function HeroCanvas() {
  const webgl = useSyncExternalStore(noop, hasWebGL, () => false);
  return webgl ? <CheeseScene /> : <Fallback />;
}
