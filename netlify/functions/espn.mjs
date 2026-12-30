// Intermediario con caché para la API pública (no oficial) de ESPN.
// Se usa desde el sitio como: /.netlify/functions/espn?r=news | scoreboard&dates=YYYYMMDD | standings
// Ventajas: una sola llamada a ESPN cada pocos minutos aunque entren muchos visitantes,
// y si ESPN cambia algo se arregla en un solo lugar.

const BASE = "https://site.api.espn.com/apis";

// Solo se permiten estas rutas (así no funciona como proxy abierto)
const RUTAS = {
  news: () => `${BASE}/site/v2/sports/basketball/nba/news?limit=50`,
  leaders: () => `${BASE}/site/v3/sports/basketball/nba/leaders`,
  scoreboard: (q) => {
    const dates = q.get("dates");
    if (dates && !/^\d{8}$/.test(dates)) throw new Error("fecha inválida");
    return `${BASE}/site/v2/sports/basketball/nba/scoreboard${dates ? `?dates=${dates}` : ""}`;
  },
  standings: () => `${BASE}/v2/sports/basketball/nba/standings`
};

// Segundos que el CDN de Netlify guarda cada respuesta
const TTL = { news: 300, scoreboard: 30, standings: 300, leaders: 900 };

const json = (obj, status) =>
  new Response(JSON.stringify(obj), { status, headers: { "Content-Type": "application/json; charset=utf-8" } });

export default async (req) => {
  const q = new URL(req.url).searchParams;
  const r = q.get("r");
  if (!RUTAS[r]) return json({ error: "ruta no permitida" }, 400);

  let destino;
  try {
    destino = RUTAS[r](q);
  } catch {
    return json({ error: "parámetros inválidos" }, 400);
  }

  try {
    const res = await fetch(destino, { headers: { "User-Agent": "nba-news/1.0" } });
    if (!res.ok) throw new Error(`ESPN ${res.status}`);
    return new Response(await res.text(), {
      status: 200,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "public, max-age=0, must-revalidate",
        "Netlify-CDN-Cache-Control": `public, s-maxage=${TTL[r]}, stale-while-revalidate=300`
      }
    });
  } catch {
    return json({ error: "No se pudo obtener datos de ESPN" }, 502);
  }
};
