import { useState, useEffect } from "react";
import Modal from "./Modal";
import SectionHeader from "./SectionHeader";
import useSeo from "../seo/useSeo";
import EstadoCarga from "./EstadoCarga";
import TeamLogo from "./TeamLogo";
import { getPartidos } from "../services/espn";
import { useFavoritos } from "../context/Favoritos";
import { mencionaFavorito } from "../utils/favoritos";

const mismoDia = (a, b) => a.toDateString() === b.toDateString();

function FilaEquipo({ equipo, gana, mostrarPuntos }) {
  return (
    <span className={`score-row ${gana ? "winner" : ""}`}>
      <TeamLogo equipo={equipo} className="score-logo" />
      <span className="score-team">
        {equipo.nombre}
        {equipo.record && <small>{equipo.record}</small>}
      </span>
      <span className="score-pts">{mostrarPuntos ? equipo.puntos : "–"}</span>
    </span>
  );
}

export default function Scores() {
  useSeo({ title: "Resultados NBA de hoy y marcadores en vivo", description: "Marcadores de los partidos de la NBA día por día: resultados finales, partidos en vivo y próximos juegos.", path: "/resultados" });
  const [fecha, setFecha] = useState(new Date());
  const [partidos, setPartidos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(false);
  const [abierto, setAbierto] = useState(null);
  const { favoritos } = useFavoritos();
  const [soloFav, setSoloFav] = useState(false);
  const visibles = soloFav
    ? partidos.filter(p => mencionaFavorito(`${p.local.nombre} ${p.visitante.nombre}`, favoritos))
    : partidos;

  const cargar = () => {
    setCargando(true);
    setError(false);
    getPartidos(fecha)
      .then(setPartidos)
      .catch(() => setError(true))
      .finally(() => setCargando(false));
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(cargar, [fecha]);

  const mover = (dias) => {
    const nueva = new Date(fecha);
    nueva.setDate(nueva.getDate() + dias);
    setFecha(nueva);
  };

  const etiqueta = mismoDia(fecha, new Date())
    ? "Hoy"
    : fecha.toLocaleDateString("es-AR", { weekday: "short", day: "numeric", month: "short" });

  return (
    <div className="scores-container">
      <SectionHeader title="Resultados" subtitle="Marcadores de la liga, día por día" />

      <div className="date-nav">
        <button type="button" className="icon-btn" aria-label="Día anterior" onClick={() => mover(-1)}>‹</button>
        <strong>{etiqueta}</strong>
        <button type="button" className="icon-btn" aria-label="Día siguiente" onClick={() => mover(1)}>›</button>
      </div>

      {favoritos.length > 0 && (
        <div className="filters">
          <button type="button" className={`chip ${soloFav ? "active" : ""}`} aria-pressed={soloFav} onClick={() => setSoloFav(!soloFav)}>
            Solo mis equipos
          </button>
        </div>
      )}
      <EstadoCarga cargando={cargando} error={error} onReintentar={cargar} alto={150}>
        <div className="scores-grid">
          {visibles.length === 0 && (
            <div className="empty-state"><strong>No hay partidos este día</strong>Probá con otra fecha.</div>
          )}
          {visibles.map((p) => {
            const jugado = p.estado !== "pre";
            return (
              <button type="button" key={p.id} className="score-card" onClick={() => setAbierto(p)}>
                <span className="score-status">
                  {p.estado === "in" ? <span className="live">En vivo</span> : <span>{p.estado === "post" ? "Final" : "Próximo"}</span>}
                  <span>{p.estado === "post" ? "Ver detalle" : p.detalleEstado}</span>
                </span>
                <FilaEquipo equipo={p.visitante} mostrarPuntos={jugado} gana={p.estado === "post" && p.visitante.puntos > p.local.puntos} />
                <FilaEquipo equipo={p.local} mostrarPuntos={jugado} gana={p.estado === "post" && p.local.puntos > p.visitante.puntos} />
              </button>
            );
          })}
        </div>
      </EstadoCarga>

      <Modal abierto={!!abierto} onClose={() => setAbierto(null)}>
        {abierto && (
          <>
            <div className="modal-score">
              {[abierto.visitante, abierto.local].map((e, i) => (
                <div key={i} className="modal-side">
                  <TeamLogo equipo={e} className="modal-team-logo" />
                  <strong className="modal-pts">{abierto.estado === "pre" ? "–" : e.puntos}</strong>
                  <small>{e.nombre}{e.record ? ` · ${e.record}` : ""}</small>
                </div>
              ))}
            </div>
            <h3 className="modal-title">{abierto.detalleEstado}</h3>
            <ul className="stats-list">
              {abierto.sede && <li className="stat"><span>Sede</span><strong>{abierto.sede}</strong></li>}
              {[abierto.visitante, abierto.local].filter(e => e.lider).map((e, i) => (
                <li key={i} className="stat">
                  <span>Líder de {e.sigla}</span>
                  <strong>{e.lider.athlete?.displayName} ({e.lider.displayValue} pts)</strong>
                </li>
              ))}
            </ul>
          </>
        )}
      </Modal>
    </div>
  );
}
