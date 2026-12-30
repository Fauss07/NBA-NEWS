import { Link, useParams } from "react-router-dom";
import guias from "../data/guias";
import NotFound from "./NotFound";
import useSeo from "../seo/useSeo";
import { SITE_URL } from "../seo/site";
import breadcrumbs from "../seo/breadcrumbs";
import ShareBar from "./ShareBar";

export default function GuiaPage() {
  const { slug } = useParams();
  const guia = guias.find(g => g.slug === slug);

  useSeo(guia ? {
    title: guia.titulo,
    description: guia.descripcion,
    path: `/guia/${slug}`,
    jsonLd: [breadcrumbs([
      { nombre: "Inicio", path: "/" },
      { nombre: "Guías", path: "/guia" },
      { nombre: guia.titulo, path: `/guia/${slug}` }
    ]), {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: guia.titulo,
      description: guia.descripcion,
      inLanguage: "es",
      datePublished: guia.fecha || "2026-12-15",
      mainEntityOfPage: `${SITE_URL}/guia/${slug}`
    }]
  } : { title: "Guía no encontrada", description: "Esta guía no existe.", path: `/guia/${slug}`, noindex: true });

  if (!guia) return <NotFound />;
  const otras = guias.filter(g => g.slug !== slug).slice(0, 3);

  return (
    <article className="team-page">
      <nav className="breadcrumb" aria-label="Ruta">
        <Link to="/guia">Guías</Link> <span aria-hidden="true">/</span> <span>{guia.titulo}</span>
      </nav>
      <h1 className="team-page-title" style={{ textAlign: "left" }}>{guia.titulo}</h1>
      <p className="section-sub" style={{ margin: "0.5rem 0 1.5rem" }}>{guia.intro}</p>

      <ShareBar titulo={guia.titulo} path={`/guia/${slug}`} />

      {guia.secciones.map(sec => (
        <section key={sec.h} className="prose">
          <h2>{sec.h}</h2>
          {sec.p.map((t, i) => <p key={i}>{t}</p>)}
        </section>
      ))}

      <section className="panel prose">
        <h2>Seguí explorando</h2>
        <p>
          Mirá los <Link className="card-link" to="/equipos">30 equipos de la NBA</Link> o armá tu{" "}
          <Link className="card-link" to="/equipo-ideal">equipo ideal</Link>.
        </p>
        {otras.map(o => (
          <p key={o.slug}><Link className="card-link" to={`/guia/${o.slug}`}>{o.titulo} →</Link></p>
        ))}
      </section>
    </article>
  );
}
