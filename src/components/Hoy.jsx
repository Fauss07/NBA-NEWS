import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import SectionHeader from "./SectionHeader";
import EstadoCarga from "./EstadoCarga";
import useSeo from "../seo/useSeo";
import { getPartidos, getPosiciones } from "../services/espn";

const fechaLarga = new Date().toLocaleDateString("es-AR", { weekday: "long", day: "numeric", month: "long" });

const marcador = (p) => `${p.visitante.nombre} ${p.visitante.puntos} - ${p.local.puntos} ${p.local.nombre}`;
const dif = (p) => Math.abs(p.local.puntos - p.visitante.puntos);
const num = (l) => parseFloat(l?.displayValue) || 0;

// Racha: "W5" -> { tipo: "G", n: 5 }
function racha(txt = "") {
  const m = /^([WL])\s*(\d+)/i.exec(txt);
  return m ? { tipo: m[1].toUpperCase() === "W" ? "G" : "P", n: Number(m[2]) } : null;
}

function ListaTop({ titulo, items }) {
  return (
    <div className="panel leaders-card">
      <h3>{titulo}</h3>
      <ol>
        {items.map((x, n) => (
          <li key={x.clave}>
            <span className="ld-rank">{n + 1}</span>
            <span className="ld-name">{x.nombre}<small>{x.detalle}</small></span>
            <strong className="ld-val">{x.valor}</strong>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Hoy() {
  useSeo({
    title: "Resumen del día de la NBA: resultados, líderes y rachas",
    description: "Resumen diario de la NBA: partidos del día, mayor diferencia, líderes en puntos, rebotes y asistencias, y equipos en racha.",
    path: "/hoy"
  });

  const [partidos, setPartidos] = useState([]);
  const [tablas, setTablas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(false);

  const cargar = () => {
    setCargando(true); setError(false);
    Promise.all([getPartidos(new Date()), getPosiciones().catch(() => [])])
      .then(([p, t]) => { setPartidos(p); setTablas(t); })
      .catch(() => setError(true))
      .finally(() => setCargando(false));
  };
  useEffect(cargar, []);

  const finales = partidos.filter(p => p.estado === "post");
  const vivos = partidos.filter(p => p.estado === "in");
  const proximos = partidos.filter(p => p.estado === "pre");
  const jugados = [...finales, ...vivos];

  const masAmplio = [...finales].sort((a, b) => dif(b) - dif(a))[0];
  const masAjustado = [...finales].sort((a, b) => dif(a) - dif(b))[0];
  const masPuntos = [...finales].sort((a, b) => (b.local.puntos + b.visitante.puntos) - (a.local.puntos + a.visitante.puntos))[0];

  // Mejores individuales del día, tomados de los líderes de cada equipo
  const mejores = (clave) => jugados
    .flatMap(p => [p.local, p.visitante].map(e => ({ l: e.lideres?.[clave], sigla: e.sigla })))
    .filter(x => x.l)
    .sort((a, b) => num(b.l) - num(a.l))
    .slice(0, 3)
    .map((x, i) => ({ clave: `${clave}${i}`, nombre: x.l.athlete?.displayName, detalle: x.sigla, valor: x.l.displayValue }));

  const todos = tablas.flatMap(t => t.filas.map(f => ({ ...f, conf: t.nombre, r: racha(f.racha) })));
  const rachas = (tipo) => todos
    .filter(f => f.r?.tipo === tipo)
    .sort((a, b) => b.r.n - a.r.n)
    .slice(0, 3)
    .map(f => ({ clave: f.sigla, nombre: f.nombre, detalle: `Conferencia ${f.conf}`, valor: f.r.n }));
  const ganando = rachas("G"), perdiendo = rachas("P");

  const diaria = [["points", "Puntos"], ["rebounds", "Rebotes"], ["assists", "Asistencias"]]
    .map(([clave, titulo]) => ({ titulo, items: mejores(clave) }))
    .filter(x => x.items.length);

  return (
    <>
      <SectionHeader title="Resumen del día" subtitle={fechaLarga.charAt(0).toUpperCase() + fechaLarga.slice(1)} />
      <EstadoCarga cargando={cargando} error={error} onReintentar={cargar} alto={120} cantidad={4}>
        <section className="panel prose">
          <h2>Cómo va la jornada</h2>
          <p>
            {partidos.length === 0
              ? "Hoy no hay partidos programados en la NBA."
              : `Hoy hay ${partidos.length} ${partidos.length === 1 ? "partido" : "partidos"}: ${finales.length} finalizados, ${vivos.length} en juego y ${proximos.length} por jugar.`}{" "}
            <Link className="card-link" to="/resultados">Ver todos los resultados →</Link>
          </p>
        </section>

        {finales.length > 0 && (
          <section className="prose">
            <h2>Destacados de los partidos</h2>
            <ul className="stats-list">
              <li className="stat"><span>Mayor diferencia ({dif(masAmplio)})</span><strong>{marcador(masAmplio)}</strong></li>
              <li className="stat"><span>Más ajustado ({dif(masAjustado)})</span><strong>{marcador(masAjustado)}</strong></li>
              <li className="stat"><span>Más puntos ({masPuntos.local.puntos + masPuntos.visitante.puntos})</span><strong>{marcador(masPuntos)}</strong></li>
            </ul>
          </section>
        )}

        {diaria.length > 0 && (
          <section className="prose">
            <h2>Líderes del día</h2>
            <div className="leaders-grid">
              {diaria.map(d => <ListaTop key={d.titulo} titulo={d.titulo} items={d.items} />)}
            </div>
          </section>
        )}

        {(ganando.length > 0 || perdiendo.length > 0) && (
          <section className="prose">
            <h2>Equipos en racha</h2>
            <div className="leaders-grid">
              {ganando.length > 0 && <ListaTop titulo="Victorias seguidas" items={ganando} />}
              {perdiendo.length > 0 && <ListaTop titulo="Derrotas seguidas" items={perdiendo} />}
            </div>
          </section>
        )}

        {tablas.length > 0 && (
          <section className="prose">
            <h2>Punteros de cada conferencia</h2>
            <ul className="stats-list">
              {tablas.map(t => t.filas[0] && (
                <li key={t.nombre} className="stat"><span>Conferencia {t.nombre}</span><strong>{t.filas[0].nombre} ({t.filas[0].g}-{t.filas[0].p})</strong></li>
              ))}
            </ul>
            <p><Link className="card-link" to="/posiciones">Ver la tabla completa →</Link></p>
          </section>
        )}
      </EstadoCarga>
    </>
  );
}
