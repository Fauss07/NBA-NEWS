import { Link } from "react-router-dom";
import TeamLogo from "./TeamLogo";
import FavBtn from "./FavBtn";
import slugify from "../utils/slug";

export default function Team({ equipo }) {
  const slug = slugify(equipo.nombre);
  return (
    <div className="team-wrap">
      <Link to={`/equipos/${slug}`} className="team-card" style={{ "--team": equipo.color }}>
        <span className="team-sigla">{equipo.sigla}</span>
        <TeamLogo equipo={equipo} className="team-logo" />
        <h2>{equipo.nombre}</h2>
        <span className="team-meta">{equipo.ciudad}</span>
      </Link>
      <FavBtn slug={slug} nombre={equipo.nombre} />
    </div>
  );
}
