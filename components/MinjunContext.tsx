"use client";

import { createContext, use, useCallback, useEffect, useState } from "react";
import { MINJUN_CODEX } from "@/lib/site";

const STORAGE_KEY = "cheese-minjun-codex-v1";

type MinjunContextValue = {
  discovered: number[];
  total: number;
  modalOpen: boolean;
  lastDiscovered: number | null;
  discover: (stage: number) => boolean;
  openCodex: () => void;
  closeCodex: () => void;
  resetCodex: () => void;
};

const MinjunContext = createContext<MinjunContextValue | null>(null);

function readStored(): number[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((n): n is number => typeof n === "number" && n >= 1 && n <= MINJUN_CODEX.length)
      .sort((a, b) => a - b);
  } catch {
    return [];
  }
}

export function MinjunProvider({ children }: { children: React.ReactNode }) {
  const [discovered, setDiscovered] = useState<number[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [lastDiscovered, setLastDiscovered] = useState<number | null>(null);

  useEffect(() => {
    setDiscovered(readStored());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(discovered));
    } catch {
      /* 저장 공간 제한 시 무시 */
    }
  }, [discovered, hydrated]);

  const discover = useCallback((stage: number) => {
    let added = false;
    setDiscovered((prev) => {
      if (prev.includes(stage)) return prev;
      added = true;
      return [...prev, stage].sort((a, b) => a - b);
    });
    if (added) {
      setLastDiscovered(stage);
    }
    return added;
  }, []);

  const openCodex = useCallback(() => setModalOpen(true), []);
  const closeCodex = useCallback(() => setModalOpen(false), []);
  const resetCodex = useCallback(() => {
    setDiscovered([]);
    setLastDiscovered(null);
  }, []);

  return (
    <MinjunContext
      value={{
        discovered,
        total: MINJUN_CODEX.length,
        modalOpen,
        lastDiscovered,
        discover,
        openCodex,
        closeCodex,
        resetCodex,
      }}
    >
      {children}
    </MinjunContext>
  );
}

export function useMinjunCodex() {
  const ctx = use(MinjunContext);
  if (!ctx) throw new Error("useMinjunCodex must be used inside MinjunProvider");
  return ctx;
}
