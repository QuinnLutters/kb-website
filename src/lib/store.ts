"use client";

import { useSyncExternalStore } from "react";
import { defaultInterests, interests as allInterests, MAX_INTERESTS, type Interest } from "@/data/content";
import { STORAGE_KEY } from "./settings-script";

// Everything a visitor chooses. It only lives in their own browser.
export type Shared = { id: string; title: string; place: string; decade: string; type: string; hadFile: boolean };
export type State = {
  onboarded: boolean;
  interests: Interest[];
  personal: boolean;
  marked: string[]; // saved memories, kept books and events you're going to
  shared: Shared[];
  simple: boolean;
  textSize: 0 | 1 | 2;
  underline: boolean;
  lessMotion: boolean | null; // null: follow the device
};

const initial: State = {
  onboarded: false, interests: defaultInterests, personal: true, marked: [], shared: [],
  simple: false, textSize: 0, underline: false, lessMotion: null,
};

let state: State = initial;
let loaded = false;
const listeners = new Set<() => void>();

const strings = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []);

function read(): State {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}");
    const s: State = { ...initial, ...raw };
    s.interests = raw.interests
      ? allInterests.filter((i) => strings(raw.interests).includes(i)).sort((a, b) => raw.interests.indexOf(a) - raw.interests.indexOf(b)).slice(0, MAX_INTERESTS)
      : defaultInterests;
    s.marked = strings(raw.marked);
    s.shared = Array.isArray(raw.shared) ? raw.shared : [];
    return s;
  } catch {
    return initial;
  }
}

function get(): State {
  if (!loaded) { state = read(); loaded = true; }
  return state;
}

function apply(s: State) {
  const d = document.documentElement.dataset;
  if (s.textSize) d.text = String(s.textSize); else delete d.text;
  if (s.underline) d.underline = ""; else delete d.underline;
  if (s.lessMotion === null) delete d.motion; else d.motion = s.lessMotion ? "less" : "full";
}

export function update(patch: Partial<State>) {
  state = { ...get(), ...patch };
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { /* private window: it still works until you close it */ }
  apply(state);
  listeners.forEach((l) => l());
}


function subscribe(l: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key !== STORAGE_KEY && e.key !== null) return;
    state = read();
    apply(state);
    l();
  };
  listeners.add(l);
  window.addEventListener("storage", onStorage);
  return () => { listeners.delete(l); window.removeEventListener("storage", onStorage); };
}

export const useStore = () => useSyncExternalStore(subscribe, get, () => initial);

export function toggleMarked(key: string) {
  const { marked } = get();
  update({ marked: marked.includes(key) ? marked.filter((k) => k !== key) : [...marked, key] });
}

// The memory someone is adding. Files stay on their own device and are gone after a reload.
export type Draft = {
  url: string | null; media: "image" | "video" | "audio" | "other" | null; fileName: string;
  title: string; story: string; place: string; decade: string; consent: boolean;
};
export const emptyDraft: Draft = { url: null, media: null, fileName: "", title: "", story: "", place: "", decade: "", consent: false };

let draft = emptyDraft;
let sent: (Draft & { id: string }) | null = null;
export const sentFiles = new Map<string, { url: string; media: Draft["media"] }>();
const draftListeners = new Set<() => void>();
const subscribeDraft = (l: () => void) => { draftListeners.add(l); return () => { draftListeners.delete(l); }; };

export function setDraft(patch: Partial<Draft>) {
  draft = { ...draft, ...patch };
  draftListeners.forEach((l) => l());
}
export const useDraft = () => useSyncExternalStore(subscribeDraft, () => draft, () => emptyDraft);
export const useSent = () => useSyncExternalStore(subscribeDraft, () => sent, () => null);

export function chooseFile(file: File) {
  if (draft.url) URL.revokeObjectURL(draft.url);
  const kind = file.type.split("/")[0];
  setDraft({ url: URL.createObjectURL(file), fileName: file.name, media: kind === "image" || kind === "video" || kind === "audio" ? kind : "other" });
}

export function removeFile() {
  if (draft.url) URL.revokeObjectURL(draft.url);
  setDraft({ url: null, media: null, fileName: "" });
}

const typeOf = { image: "Photo", video: "Video", audio: "Song", other: "Story" } as const;

export function sendDraft(title: string) {
  const id = `mine-${get().shared.length + 1}-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  sent = { ...draft, title, id };
  if (draft.url) sentFiles.set(id, { url: draft.url, media: draft.media });
  update({ shared: [{ id, title, place: draft.place.trim(), decade: draft.decade, type: draft.media ? typeOf[draft.media] : "Story", hadFile: !!draft.url }, ...get().shared] });
  draft = emptyDraft;
  draftListeners.forEach((l) => l());
}
