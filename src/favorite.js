// Auswahl der eigenen Mannschaft ("Meine") und Liste der Jugendmannschaften des Vereins.
import { config } from "../config.js";
import { getSetting, setSetting } from "./store.js";

const AGE_ORDER = ["A", "B", "C", "D", "E", "F"];
const GENDER_ORDER = { m: 0, w: 1, g: 2 };
const FORGET_AFTER_MS = 200 * 24 * 3600 * 1000; // Staffeln vergangener Saisons verschwinden

export function getFavoriteId() {
  return String(getSetting("favoriteClassId", config.favoriteClassId));
}

export function setFavoriteId(id) {
  setSetting("favoriteClassId", String(id));
}

/** Merkt sich alle Jugendstaffeln des Vereins (jede Woche liefert nur einen Teil). */
export function rememberLeagues(leagues, now = Date.now()) {
  const map = new Map(knownLeagues().map((l) => [l.id, l]));
  for (const l of leagues) {
    if (!l.id || !l.youth) continue;
    map.set(l.id, { id: l.id, short: l.short, long: l.long, ageGroup: l.ageGroup, gender: l.gender, seen: now });
  }
  const list = [...map.values()].filter((l) => now - (l.seen ?? now) < FORGET_AFTER_MS);
  setSetting("leagues", list);
  return list;
}

export function knownLeagues() {
  const v = getSetting("leagues", []);
  return Array.isArray(v) ? v : [];
}

export function favoriteLeague() {
  const id = getFavoriteId();
  return knownLeagues().find((l) => l.id === id) ?? null;
}

/** Gruppiert Staffeln nach Altersklasse: [{ age: "D", label: "D-Jugend", leagues: [...] }] */
export function groupLeagues(leagues) {
  const groups = new Map();
  const sorted = [...leagues].sort((a, b) =>
    AGE_ORDER.indexOf(a.ageGroup) - AGE_ORDER.indexOf(b.ageGroup) ||
    (GENDER_ORDER[a.gender] ?? 9) - (GENDER_ORDER[b.gender] ?? 9) ||
    String(a.long).localeCompare(String(b.long), "de"));
  for (const l of sorted) {
    const age = AGE_ORDER.includes(l.ageGroup) ? l.ageGroup : "?";
    if (!groups.has(age)) groups.set(age, { age, label: age === "?" ? "Weitere" : `${age}-Jugend`, leagues: [] });
    groups.get(age).leagues.push(l);
  }
  return [...groups.values()];
}
