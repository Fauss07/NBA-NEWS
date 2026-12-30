import { useState, useEffect } from "react";
import SectionHeader from "./SectionHeader";
import EstadoCarga from "./EstadoCarga";
import useSeo from "../seo/useSeo";
import { getLideres } from "../services/espn";

export default function Lideres() {
  useSeo({
    title: "Líderes de la NBA: máximos anotadores, reboteadores y asistentes",
    description: "Los líderes de la temporada de la NBA en puntos, rebotes, asistencias y más, actualizados automáticamente.",
    path: "/lideres"
  });

  const [cats, setCats] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(false);

  const cargar = () => {
    setCargando(true); setError(false);
    getLideres().then(setCats).catch(() => setError(true)).finally(() => setCargando(false));
  };
  useEffect(cargar, []);

  return (
    <>
      <SectionHeader title="Líderes de la liga" subtitle="Los mejores de la temporada, actualizados solos" />
      <EstadoCarga cargando={cargando} error={error} onReintentar={cargar} alto={240} cantidad={6}>
        {cats.length === 0 ? (
          <div className="empty-state"><strong>Los líderes no están disponibles ahora</strong>Volvé a intentar más tarde.</div>
        ) : (
          <div className="leaders-grid">
            {cats.slice(0, 8).map(c => (
              <section key={c.nombre} className="panel leaders-card">
                <h2>{c.nombre}</h2>
                <ol>
                  {c.items.map((i, n) => (
                    <li key={i.nombre}>
                      <span className="ld-rank">{n + 1}</span>
                      <span className="ld-name">{i.nombre}<small>{i.equipo}</small></span>
                      <strong className="ld-val">{i.valor}</strong>
                    </li>
                  ))}
                </ol>
              </section>
            ))}
          </div>
        )}
      </EstadoCarga>
    </>
  );
}
