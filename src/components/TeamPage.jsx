import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import equipos from "../data/Equipos";
import slugify from "../utils/slug";
import TeamLogo from "./TeamLogo";
import NotFound from "./NotFound";
import FavBtn from "./FavBtn";
import ShareBar from "./ShareBar";
import NewsCard from "./NewsCard";
import { getNoticias } from "../services/espn";
import { mencionaFavorito } from "../utils/favoritos";
import useSeo from "../seo/useSeo";
import breadcrumbs from "../seo/breadcrumbs";

export default function TeamPage() {
  const { slug } = useParams();
  const equipo = equipos.find(e => slugify(e.nombre) === slug);

  // Noticias recientes que mencionan al equipo (se actualizan solas)
  const [noticias, setNoticias] = useState(null);
  useEffect(() => {
    setNoticias(null);
    if (!equipo) return;
    getNoticias()
      .then(lista => setNoticias(lista.filter(n => mencionaFavorito(`${n.title} ${n.description}`, [slug])).slice(0, 6)))
      .catch(() => setNoticias([]));
  }, [slug]); // eslint-disable-line react-hooks/exhaustive-deps

  useSeo(equipo ? {
    title: `${equipo.nombre} (${equipo.sigla}): ciudad, conferencia y división`,
    description: `${equipo.nombre} de ${equipo.ciudad}: juega en la Conferencia ${equipo.conferencia}, División ${equipo.division} de la NBA. Conocé a sus rivales de división.`,
    path: `/equipos/${slug}`,
    jsonLd: [breadcrumbs([
      { nombre: "Inicio", path: "/" },
      { nombre: "Equipos", path: "/equipos" },
      { nombre: equipo.nombre, path: `/equipos/${slug}` }
    ]), {
      "@context": "https://schema.org",
      "@type": "SportsTeam",
      name: equipo.nombre,
      sport: "Basketball",
      foundingDate: String(equipo.fundacion),
      location: { "@type": "Place", name: equipo.ciudad },
      memberOf: { "@type": "SportsOrganization", name: "NBA" }
    }]
  } : { title: "Equipo no encontrado", description: "Este equipo no existe.", path: `/equipos/${slug}`, noindex: true });

  if (!equipo) return <NotFound />;

  const rivales = equipos.filter(e => e.division === equipo.division && e.nombre !== equipo.nombre);

  return (
    <article className="team-page" style={{ "--team": equipo.color }}>
      <nav className="breadcrumb" aria-label="Ruta">
        <Link to="/equipos">Equipos</Link> <span aria-hidden="true">/</span> <span>{equipo.nombre}</span>
      </nav>

      <div className="team-hero team-hero-page">
        <TeamLogo equipo={equipo} className="modal-logo" alt={`Logo de ${equipo.nombre}`} />
        <h1 className="team-page-title">{equipo.nombre}</h1>
        <FavBtn slug={slug} nombre={equipo.nombre} className="fav-hero" />
        <div className="chips">
          <span className="tag">Conferencia {equipo.conferencia}</span>
          <span className="tag">División {equipo.division}</span>
        </div>
      </div>

      <ShareBar titulo={equipo.nombre} path={`/equipos/${slug}`} />

      <section className="panel prose">
        <h2>Sobre los {equipo.nombre}</h2>
        <p>
          {equipo.nombre} ({equipo.sigla}) representa a {equipo.ciudad} en la NBA. Compite en la
          Conferencia {equipo.conferencia}, dentro de la División {equipo.division}.
        </p>
        {equipo.descripcion && <p>{equipo.descripcion}</p>}
      </section>

      {equipo.historia && (
        <section className="panel prose">
          <h2>Historia</h2>
          <p>{equipo.historia}</p>
          <p>Año de fundación: {equipo.fundacion}.</p>
          <Link className="card-link" to={`/comparar?a=${slug}`}>Comparar con otro equipo →</Link>
        </section>
      )}

      <section className="prose">
        <h2>Últimas noticias de {equipo.nombre}</h2>
        {noticias === null ? (
          <div className="skeleton" style={{ height: 120 }} />
        ) : noticias.length === 0 ? (
          <p>No hay noticias recientes sobre este equipo ahora. Mirá <Link className="card-link" to="/">todas las noticias de la NBA →</Link></p>
        ) : (
          <ul className="news-grid compact">
            {noticias.map(n => <li key={n.url}><NewsCard noticia={n} /></li>)}
          </ul>
        )}
      </section>

      <section className="prose">
        <h2>Rivales de la División {equipo.division}</h2>
        <div className="teams-grid">
          {rivales.map(r => (
            <Link key={r.nombre} to={`/equipos/${slugify(r.nombre)}`} className="team-card" style={{ "--team": r.color }}>
              <TeamLogo equipo={r} className="team-logo" />
              <h3>{r.nombre}</h3>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
