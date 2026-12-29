import { useSyncExternalStore } from "react";
import { seedOffers, seedSettings } from "./seed";
import type { DemoOffer, DemoSettings } from "./types";

/** Bump `version` when the shape changes: older data is then replaced with fresh examples. */
const VERSION = 1;
const STORAGE_KEY = "job-saver-demo";

type DemoState = {
  version: number;
  /** Never reused after a delete, like an identity column in Postgres. */
  nextId: number;
  /** Newest first. */
  offers: DemoOffer[];
  settings: DemoSettings;
};

const freshState = (): DemoState => {
  const offers = seedOffers(new Date());
  return {
    version: VERSION,
    nextId: offers.length + 1,
    offers,
    settings: seedSettings,
  };
};

/** JSON has no dates, so ISO strings go back to Date here. Null for missing or damaged data. */
const parseState = (json: string | null): DemoState | null => {
  if (!json) return null;

  try {
    const data = JSON.parse(json);
    if (data?.version !== VERSION || !Array.isArray(data.offers)) return null;

    return {
      ...data,
      settings: { ...seedSettings, ...data.settings },
      offers: data.offers.map((o: DemoOffer) => ({
        ...o,
        createdAt: new Date(o.createdAt),
        postedAt: o.postedAt && new Date(o.postedAt),
        expiresAt: o.expiresAt && new Date(o.expiresAt),
      })),
    };
  } catch {
    return null;
  }
};

/** False when the browser refuses (storage full or blocked). The demo then works until the tab closes. */
const persist = (next: DemoState): boolean => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    return true;
  } catch (err) {
    console.warn("Demo data not saved:", err);
    return false;
  }
};

const readStorage = (): string | null => {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
};

// Kept in memory because useSyncExternalStore needs the same object back until something changes.
let state: DemoState | null = null;
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((listener) => listener());

/** Current demo data. Browser only. */
export const getDemoState = (): DemoState => {
  if (!state) {
    state = parseState(readStorage());
    if (!state) {
      state = freshState();
      persist(state);
    }
  }
  return state;
};

export const setDemoState = (
  update: (current: DemoState) => Partial<DemoState>,
): boolean => {
  const current = getDemoState();
  state = { ...current, ...update(current) };
  const saved = persist(state);
  notify();
  return saved;
};

export const resetDemo = () => setDemoState(freshState);

/** Another tab changed the data. */
const onStorage = (e: StorageEvent) => {
  if (e.key !== STORAGE_KEY && e.key !== null) return; // null = storage cleared
  state = null;
  notify();
};

const subscribe = (listener: () => void) => {
  if (listeners.size === 0) window.addEventListener("storage", onStorage);
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", onStorage);
  };
};

/** Demo data as React state. Null on the server and during hydration, where localStorage doesn't exist. */
export const useDemoState = (): DemoState | null =>
  useSyncExternalStore<DemoState | null>(subscribe, getDemoState, () => null);
