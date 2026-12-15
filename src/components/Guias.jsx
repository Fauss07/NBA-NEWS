import { Link } from "react-router-dom";
import guias from "../data/guias";
import SectionHeader from "./SectionHeader";
import useSeo from "../seo/useSeo";

export default function Guias() {
  useSeo({
    title: "Guías de la NBA: reglas, posiciones y estadísticas",
    description: "Guías en español para entender la NBA: cómo funciona la liga, las posiciones del básquet y qué significan las estadísticas.",
    path: "/guia"
  });

  return (
    <>
      <SectionHeader title="Guías" subtitle="Todo para entender la NBA, explicado simple" />
      <div className="news-grid">
        {guias.map(g => (
          <Link key={g.slug} to={`/guia/${g.slug}`} className="Cards guia-card">
            <div className="card-body">
              <span className="tag">Guía</span>
              <h3>{g.titulo}</h3>
              <p>{g.descripcion}</p>
              <span className="card-link">Leer guía <span aria-hidden="true">→</span></span>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
