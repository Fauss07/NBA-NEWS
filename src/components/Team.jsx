import { Link } from "react-router-dom";
import TeamLogo from "./TeamLogo";
import slugify from "../utils/slug";

export default function Team({ equipo }) {
  return (
    <Link
      to={`/equipos/${slugify(equipo.nombre)}`}
      className="team-card"
      style={{ "--team": equipo.color }}
    >
      <span className="team-sigla">{equipo.sigla}</span>
      <TeamLogo equipo={equipo} className="team-logo" />
      <h3>{equipo.nombre}</h3>
      <span className="team-meta">{equipo.ciudad}</span>
    </Link>
  );
}
