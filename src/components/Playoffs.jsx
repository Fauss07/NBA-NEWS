import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import SectionHeader from "./SectionHeader";
import EstadoCarga from "./EstadoCarga";
import TeamLogo from "./TeamLogo";
import useSeo from "../seo/useSeo";
import { getPosiciones } from "../services/espn";

// Una línea de un cruce: equipo (con puesto) o un texto de espera
function Lado({ x }) {
  if (!x.nombre) return <span className="bk-row bk-wait"><span className="bk-seed">·</span><span>{x.texto}</span></span>;
  return (
    <span className="bk-row">
      <span className="bk-seed">{x.seed}</span>
      <TeamLogo equipo={x} className="bk-logo" />
      <span className="bk-name">{x.nombre}</span>
      <span className="bk-rec">{x.g}-{x.p}</span>
    </span>
  );
}

function Cruce({ titulo, a, b }) {
  return (
    <div className="bk-match">
      <span className="bk-title">{titulo}</span>
      <Lado x={a} />
      <Lado x={b} />
    </div>
  );
}

export default function Playoffs() {
  useSeo({
    title: "Cuadro de playoffs y play-in de la NBA",
    description: "Cuadro proyectado de los playoffs y del play-in de la NBA según la tabla de posiciones actual, por conferencia.",
    path: "/playoffs"
  });

  const [tablas, setTablas] = useState([]);
  const [conf, setConf] = useState("Este");
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(false);

  const cargar = () => {
    setCargando(true); setError(false);
    getPosiciones().then(setTablas).catch(() => setError(true)).finally(() => setCargando(false));
  };
  useEffect(cargar, []);

  const filas = tablas.find(t => t.nombre === conf)?.filas || [];
  const s = (n) => (filas[n - 1] ? { ...filas[n - 1], seed: n } : { texto: `Puesto ${n}` });

  return (
    <>
      <SectionHeader title="Playoffs y play-in" subtitle="Cuadro proyectado según la tabla actual" />

      <div className="filters" role="group" aria-label="Conferencia">
        {["Este", "Oeste"].map(c => (
          <button key={c} type="button" className={`chip ${conf === c ? "active" : ""}`} aria-pressed={conf === c} onClick={() => setConf(c)}>{c}</button>
        ))}
      </div>

      <EstadoCarga cargando={cargando} error={error} onReintentar={cargar} alto={110} cantidad={4}>
        <h2 className="bk-h">Play-in</h2>
        <div className="bk-grid">
          <Cruce titulo="Puesto 7 vs 8 · el ganador queda 7.º" a={s(7)} b={s(8)} />
          <Cruce titulo="Puesto 9 vs 10 · el perdedor queda eliminado" a={s(9)} b={s(10)} />
          <Cruce titulo="Define el 8.º puesto" a={{ texto: "Perdedor del 7 vs 8" }} b={{ texto: "Ganador del 9 vs 10" }} />
        </div>

        <h2 className="bk-h">Primera ronda de playoffs (proyectada)</h2>
        <div className="bk-grid">
          <Cruce titulo="1 vs 8" a={s(1)} b={{ texto: "Ganador del play-in (8.º)" }} />
          <Cruce titulo="4 vs 5" a={s(4)} b={s(5)} />
          <Cruce titulo="3 vs 6" a={s(3)} b={s(6)} />
          <Cruce titulo="2 vs 7" a={s(2)} b={{ texto: "Ganador del play-in (7.º)" }} />
        </div>
      </EstadoCarga>

      <p className="section-sub" style={{ marginTop: "1.25rem" }}>
        Es una proyección: se arma con los puestos actuales y cambia con cada partido. Todavía no incluye los resultados
        de las series. ¿Dudas sobre las reglas? Mirá la <Link className="card-link" to="/guia/como-funciona-la-nba">guía de la NBA</Link> o la{" "}
        <Link className="card-link" to="/posiciones">tabla de posiciones</Link>.
      </p>
    </>
  );
}
