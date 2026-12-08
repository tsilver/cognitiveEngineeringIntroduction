"use client";
import { useEffect, useState } from "react";

export type Me = { enabled: boolean; user: { name: string; email: string; role: "student" | "instructor" } | null };
export type SlideKey = { week: number; v: string; slide: number };
export type Turn = { role: "student" | "tutor"; body: string; at: string };
export type Response = {
  id: number; item: number; body: string; updatedAt: string; author?: string; authorKey?: number;
  dialogue: { status: "open" | "closed"; turns: Turn[] } | null;
};
export type Note = { id: number; kind: "content" | "delivery"; body: string; teacherNote: boolean; createdAt: string; mine: boolean; author?: string };

let mePromise: Promise<Me> | null = null;
export function loadMe(force = false): Promise<Me> {
  if (!mePromise || force) {
    mePromise = fetch("/api/me", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : { enabled: false, user: null }))
      .catch(() => ({ enabled: false, user: null }));
  }
  return mePromise;
}
export function useMe(): Me | null {
  const [me, setMe] = useState<Me | null>(null);
  useEffect(() => { loadMe().then(setMe); }, []);
  return me;
}

export async function api<T>(url: string, init?: RequestInit & { body?: string }): Promise<T> {
  const r = await fetch(url, { cache: "no-store", headers: { "Content-Type": "application/json" }, ...init });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.error ?? `Request failed (${r.status})`);
  return data as T;
}

export const qs = (k: SlideKey) => `week=${k.week}&v=${encodeURIComponent(k.v)}&slide=${k.slide}`;

/** Polls a URL every `ms` while `active` and the tab is visible. */
export function usePoll<T>(url: string | null, ms: number, active = true): { data: T | null; error: string | null; refresh: () => void } {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!url || !active) return;
    let stop = false;
    const run = () => {
      if (document.visibilityState !== "visible") return;
      api<T>(url).then((d) => { if (!stop) { setData(d); setError(null); } }).catch((e) => !stop && setError(e.message));
    };
    run();
    const id = ms > 0 ? window.setInterval(run, ms) : undefined;
    return () => { stop = true; if (id) window.clearInterval(id); };
  }, [url, ms, active, tick]);
  return { data, error, refresh: () => setTick((t) => t + 1) };
}
