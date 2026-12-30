// Datos en vivo desde la API pública (no oficial) de ESPN. Puede cambiar sin aviso.
const DIRECTO = {
  news: "https://site.api.espn.com/apis/site/v2/sports/basketball/nba/news?limit=50",
  leaders: "https://site.api.espn.com/apis/site/v3/sports/basketball/nba/leaders",
  scoreboard: "https://site.api.espn.com/apis/site/v2/sports/basketball/nba/scoreboard",
  standings: "https://site.api.espn.com/apis/v2/sports/basketball/nba/standings"
};

// r: "news" | "scoreboard" | "standings". dates: YYYYMMDD (solo scoreboard)
async function obtener(r, dates) {
  const extra = dates ? `&dates=${dates}` : "";
  // 1) Intermediario propio (con caché). Si falla o no existe (por ejemplo en tu compu), sigue con el respaldo.
  try {
    const res = await fetch(`/.netlify/functions/espn?r=${r}${extra}`);
    if (res.ok && (res.headers.get("content-type") || "").includes("json")) return await res.json();
  } catch { /* usa el respaldo */ }
  // 2) Respaldo: ESPN directo desde el navegador
  const sep = DIRECTO[r].includes("?") ? "&" : "?";
  const res = await fetch(`${DIRECTO[r]}${dates ? `${sep}dates=${dates}` : ""}`);
  if (!res.ok) throw new Error(`ESPN respondió ${res.status}`);
  return res.json();
}

export async function getNoticias() {
  const data = await obtener("news");
  return (data.articles || [])
    .filter(a => a.headline && a.links?.web?.href)
    .map(a => ({
      title: a.headline,
      description: a.description || "",
      url: a.links.web.href,
      urlToImage: a.images?.[0]?.url,
      publishedAt: a.published,
      source: { name: "ESPN" },
      lang: "en" // la fuente publica en inglés
    }));
}

// fecha: objeto Date. La API espera YYYYMMDD.
export async function getPartidos(fecha) {
  const f = `${fecha.getFullYear()}${String(fecha.getMonth() + 1).padStart(2, "0")}${String(fecha.getDate()).padStart(2, "0")}`;
  const data = await obtener("scoreboard", f);
  return (data.events || []).map(ev => {
    const c = ev.competitions?.[0] || {};
    const armar = (x) => ({
      nombre: x.team?.shortDisplayName || x.team?.displayName,
      sigla: x.team?.abbreviation,
      logo: x.team?.logo,
      puntos: x.score !== undefined ? Number(x.score) : null,
      record: x.records?.[0]?.summary,
      lider: x.leaders?.find(l => l.name === "points")?.leaders?.[0],
      // Líderes del equipo en este partido: { points, rebounds, assists }
      lideres: Object.fromEntries((x.leaders || []).map(l => [l.name, l.leaders?.[0]]))
    });
    const local = c.competitors?.find(x => x.homeAway === "home");
    const visitante = c.competitors?.find(x => x.homeAway === "away");
    return {
      id: ev.id,
      estado: ev.status?.type?.state, // pre | in | post
      detalleEstado: ev.status?.type?.shortDetail,
      sede: c.venue?.fullName,
      local: armar(local || {}),
      visitante: armar(visitante || {})
    };
  });
}

// Posiciones por conferencia. Esta API vive en /apis/v2 (no en /apis/site/v2).
export async function getPosiciones() {
  const data = await obtener("standings");

  return (data.children || []).map(conf => {
    const filas = (conf.standings?.entries || []).map(e => {
      const stat = (n) => e.stats?.find(s => s.name === n);
      return {
        nombre: e.team?.shortDisplayName || e.team?.displayName,
        sigla: e.team?.abbreviation,
        logo: e.team?.logos?.[0]?.href,
        g: stat("wins")?.value ?? 0,
        p: stat("losses")?.value ?? 0,
        pct: stat("winPercent")?.value ?? 0,
        pctTxt: stat("winPercent")?.displayValue,
        dif: stat("gamesBehind")?.displayValue,
        racha: stat("streak")?.displayValue,
        seed: stat("playoffSeed")?.value
      };
    });
    // Orden: por cabeza de serie si viene en los datos; si no, por porcentaje de victorias
    const conSeed = filas.every(f => f.seed);
    filas.sort((a, b) => (conSeed ? a.seed - b.seed : b.pct - a.pct));
    return { nombre: /east/i.test(conf.name || conf.abbreviation || "") ? "Este" : "Oeste", filas };
  });
}

// Líderes de la liga (puntos, rebotes, asistencias, etc.). Se interpreta de forma defensiva
// porque es una API no oficial y su formato puede variar.
export async function getLideres() {
  const data = await obtener("leaders");
  const cats = data.leaders?.categories || data.categories || (Array.isArray(data.leaders) ? data.leaders : []);
  return cats
    .map(c => ({
      nombre: c.displayName || c.name,
      abrev: c.abbreviation || "",
      items: (c.leaders || []).slice(0, 5).map(l => ({
        nombre: l.athlete?.displayName || l.athlete?.fullName || l.displayName,
        equipo: l.team?.abbreviation || l.athlete?.team?.abbreviation || "",
        valor: l.displayValue ?? String(l.value ?? "")
      })).filter(i => i.nombre)
    }))
    .filter(c => c.items.length);
}
