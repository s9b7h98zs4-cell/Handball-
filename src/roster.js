// Kader: Zuordnung Trikotnummer → Spielername.
// Handball4All liefert im Ticker nur Nummern. Namen trägt man selbst ein; sie bleiben
// ausschließlich auf diesem Gerät (localStorage) und werden nirgends hin übertragen.
import { getSetting, setSetting } from "./store.js";

/** Normalisiert eine Trikotnummer ("07" → "7"). */
export function normNr(nr) {
  const s = String(nr ?? "").trim();
  return /^\d+$/.test(s) ? String(Number(s)) : s;
}

/**
 * Liest Zeilen wie "7 Max", "7: Max", "7 - Max Muster", "#7 Max" in { "7": "Max" }.
 * Zeilen ohne führende Nummer werden ignoriert.
 */
export function parseRoster(text) {
  const map = {};
  for (const line of String(text ?? "").split(/\r?\n/)) {
    const m = /^\s*#?\s*(\d{1,3})\s*[:.\-–=]?\s*(.+?)\s*$/.exec(line);
    if (m && m[2]) map[normNr(m[1])] = m[2];
  }
  return map;
}

/** { "7": "Max" } → "7 Max\n…", nach Nummer sortiert. */
export function formatRoster(map) {
  return Object.entries(map ?? {})
    .sort((a, b) => Number(a[0]) - Number(b[0]) || a[0].localeCompare(b[0]))
    .map(([nr, name]) => `${nr} ${name}`)
    .join("\n");
}

/**
 * Schlüssel für einen Kader. Der Vereinsname ist für alle Mannschaften eines Vereins gleich,
 * deshalb gehört die Staffel dazu (sonst hätte die D-Jugend die Namen der Herren).
 */
export function rosterKey(leagueId, teamName) {
  const team = String(teamName ?? "").trim().toLowerCase().replace(/\s+/g, " ");
  return `${leagueId || "-"}|${team}`;
}

export function getRoster(key) {
  return getSetting("roster:" + key, {}) ?? {};
}

export function setRoster(key, map) {
  setSetting("roster:" + key, map ?? {});
}

/** Name zu einer Nummer oder null. */
export function playerName(map, nr) {
  if (!map || nr == null) return null;
  return map[normNr(nr)] ?? null;
}
