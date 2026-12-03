// T3: Aufstellung (if_ticker_data.php?cmd=getAllGameInfo), wie im Tab „Aufstellung“ des Original-Tickers.
// Die Antwort enthält je Mannschaft team_members[{ player_no, prename, name }]; „N.N.“ steht für „unbekannt“.

/** Trikotnummer vereinheitlichen, damit „07“, „ 7“ und „7“ zusammenpassen. */
export function normNo(no) {
  const s = String(no ?? "").trim().toUpperCase();
  return /^\d+$/.test(s) ? String(Number(s)) : s;
}

function team(t) {
  if (!t || !Array.isArray(t.team_members)) return null;
  const players = [];
  const byNo = {};
  for (const m of t.team_members) {
    const no = normNo(m?.player_no);
    if (!no) continue;
    const pre = String(m?.prename ?? "").trim();
    const last = String(m?.name ?? "").trim();
    // Gleiche Logik wie das Original: „N.N.“ ausblenden, Vorname + Nachname.
    const name = [pre === "N.N." ? "" : pre, last === "N.N." ? "" : last].filter(Boolean).join(" ");
    const official = !/^\d+$/.test(no); // A, B, C, D = Mannschaftsoffizielle
    players.push({ no, name, official });
    if (name && !(no in byNo)) byNo[no] = name;
  }
  players.sort((a, b) => (a.official - b.official) || (a.official ? a.no.localeCompare(b.no) : Number(a.no) - Number(b.no)));
  return { club: String(t.club ?? "").trim() || null, players, byNo };
}

/** T3 → { home, away } oder null, wenn keine Aufstellung vorliegt. */
export function parseLineup(json) {
  if (!json || typeof json !== "object" || Array.isArray(json)) return null;
  const home = team(json.team_home);
  const away = team(json.team_guest);
  if (!home && !away) return null;
  if (!home?.players.length && !away?.players.length) return null;
  return { home, away };
}

/** Name zu Seite + Nummer, sonst "". */
export function playerName(lineup, side, no) {
  if (!lineup || !side || no == null) return "";
  return lineup[side]?.byNo[normNo(no)] ?? "";
}
