// Datos en vivo desde la API pública (no oficial) de ESPN. Puede cambiar sin aviso.
const BASE = "https://site.api.espn.com/apis/site/v2/sports/basketball/nba";

async function pedir(ruta) {
  const res = await fetch(`${BASE}${ruta}`);
  if (!res.ok) throw new Error(`ESPN respondió ${res.status}`);
  return res.json();
}

export async function getNoticias() {
  const data = await pedir("/news?limit=24");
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
  const data = await pedir(`/scoreboard?dates=${f}`);
  return (data.events || []).map(ev => {
    const c = ev.competitions?.[0] || {};
    const armar = (x) => ({
      nombre: x.team?.shortDisplayName || x.team?.displayName,
      sigla: x.team?.abbreviation,
      logo: x.team?.logo,
      puntos: x.score !== undefined ? Number(x.score) : null,
      record: x.records?.[0]?.summary,
      lider: x.leaders?.find(l => l.name === "points")?.leaders?.[0]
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
  const res = await fetch("https://site.api.espn.com/apis/v2/sports/basketball/nba/standings");
  if (!res.ok) throw new Error(`ESPN respondió ${res.status}`);
  const data = await res.json();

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
