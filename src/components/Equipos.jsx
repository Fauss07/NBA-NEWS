import { useState } from "react";
import equipos from "../data/Equipos";
import Team from "./Team";
import slugify from "../utils/slug";
import { useFavoritos } from "../context/Favoritos";
import SectionHeader from "./SectionHeader";
import useSeo from "../seo/useSeo";

const filtros = ["Todos", "Este", "Oeste", "Mis equipos"];

export default function Equipos() {
  useSeo({ title: "Los 30 equipos de la NBA: conferencias y divisiones", description: "Conocé a los 30 equipos de la NBA: ciudad, conferencia Este u Oeste y división de cada franquicia.", path: "/equipos" });
  const [filtro, setFiltro] = useState("Todos");
  const { favoritos } = useFavoritos();
  const lista = filtro === "Todos" ? equipos
    : filtro === "Mis equipos" ? equipos.filter(e => favoritos.includes(slugify(e.nombre)))
    : equipos.filter(e => e.conferencia === filtro);

  return (
    <>
      <SectionHeader title="Equipos" subtitle={`${lista.length} franquicias de la liga`} />
      <div className="filters" role="group" aria-label="Filtrar por conferencia">
        {filtros.map(f => (
          <button
            key={f}
            type="button"
            className={`chip ${filtro === f ? "active" : ""}`}
            aria-pressed={filtro === f}
            onClick={() => setFiltro(f)}
          >
            {f}
          </button>
        ))}
      </div>
      {lista.length === 0 && (
        <div className="empty-state">
          <strong>Todavía no marcaste favoritos</strong>
          Tocá la estrella de un equipo para seguirlo.
        </div>
      )}
      <div className="teams-grid">
        {lista.map(equipo => <Team key={equipo.nombre} equipo={equipo} />)}
      </div>
    </>
  );
}
