import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import SectionHeader from "./SectionHeader";
import EstadoCarga from "./EstadoCarga";
import TeamLogo from "./TeamLogo";
import useSeo from "../seo/useSeo";
import { getPosiciones } from "../services/espn";

// Zona según el puesto: 1-6 playoffs directos, 7-10 play-in, 11+ fuera
const zona = (i) => (i < 6 ? "directo" : i < 10 ? "playin" : "fuera");

export default function Posiciones() {
  useSeo({
    title: "Posiciones de la NBA: tabla del Este y del Oeste",
    description: "Tabla de posiciones de la NBA por conferencia, con los equipos que van a playoffs directos, al play-in o quedan afuera.",
    path: "/posiciones"
  });

  const [tablas, setTablas] = useState([]);
  const [conf, setConf] = useState("Este");
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(false);

  const cargar = () => {
    setCargando(true);
    setError(false);
    getPosiciones()
      .then(setTablas)
      .catch(() => setError(true))
      .finally(() => setCargando(false));
  };
  useEffect(cargar, []);

  const tabla = tablas.find(t => t.nombre === conf);

  return (
    <>
      <SectionHeader title="Posiciones" subtitle="Quién va directo a playoffs y quién pelea el play-in" />

      <div className="filters" role="group" aria-label="Conferencia">
        {["Este", "Oeste"].map(c => (
          <button key={c} type="button" className={`chip ${conf === c ? "active" : ""}`} aria-pressed={conf === c} onClick={() => setConf(c)}>
            {c}
          </button>
        ))}
      </div>

      <EstadoCarga cargando={cargando} error={error} onReintentar={cargar} alto={60} cantidad={8}>
        {tabla && (
          <div className="table-wrap">
            <table className="standings">
              <caption className="sr-only">Posiciones de la Conferencia {conf}</caption>
              <thead>
                <tr><th>#</th><th>Equipo</th><th>G</th><th>P</th><th>%</th><th>Dif</th><th>Racha</th></tr>
              </thead>
              <tbody>
                {tabla.filas.map((f, i) => (
                  <tr key={f.sigla} className={`zona-${zona(i)}`}>
                    <td className="pos">{i + 1}</td>
                    <td>
                      <span className="st-team">
                        <TeamLogo equipo={f} className="st-logo" />
                        <span className="st-name">{f.nombre}</span>
                      </span>
                    </td>
                    <td>{f.g}</td>
                    <td>{f.p}</td>
                    <td>{f.pctTxt ?? "–"}</td>
                    <td>{f.dif ?? "–"}</td>
                    <td>{f.racha ?? "–"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </EstadoCarga>

      <p className="section-sub">
        <Link className="card-link" to="/playoffs">Ver el cuadro de playoffs y play-in →</Link>
      </p>
      <ul className="legend">
        <li><span className="dot dot-directo" /> Puestos 1–6: playoffs directos</li>
        <li><span className="dot dot-playin" /> Puestos 7–10: juegan el play-in</li>
        <li><span className="dot dot-fuera" /> Puestos 11–15: fuera de la postemporada</li>
      </ul>
      <p className="section-sub">
        G: ganados · P: perdidos · %: porcentaje de victorias · Dif: diferencia con el líder.
        ¿No sabés cómo funciona el play-in? Leelo en nuestra{" "}
        <Link className="card-link" to="/guia/como-funciona-la-nba">guía de la NBA</Link>.
      </p>
    </>
  );
}
