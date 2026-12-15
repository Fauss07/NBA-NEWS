import { useState } from "react";
import equipos from "../data/Equipos";
import Team from "./Team";
import SectionHeader from "./SectionHeader";
import useSeo from "../seo/useSeo";

const filtros = ["Todos", "Este", "Oeste"];

export default function Equipos() {
  useSeo({ title: "Los 30 equipos de la NBA: conferencias y divisiones", description: "Conocé a los 30 equipos de la NBA: ciudad, conferencia Este u Oeste y división de cada franquicia.", path: "/equipos" });
  const [filtro, setFiltro] = useState("Todos");
  const lista = filtro === "Todos" ? equipos : equipos.filter(e => e.conferencia === filtro);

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
      <div className="teams-grid">
        {lista.map(equipo => <Team key={equipo.nombre} equipo={equipo} />)}
      </div>
    </>
  );
}
