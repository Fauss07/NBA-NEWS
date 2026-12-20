import { useState } from "react";
import glosario from "../data/glosario";
import SectionHeader from "./SectionHeader";
import useSeo from "../seo/useSeo";

export default function Glosario() {
  const [q, setQ] = useState("");
  useSeo({
    title: "Glosario de la NBA: términos y jugadas del básquet",
    description: "Glosario en español de la NBA: qué significan alley-oop, pick and roll, triple-doble, play-in, tanking y más términos del básquet.",
    path: "/glosario",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "DefinedTermSet",
      name: "Glosario de la NBA",
      inLanguage: "es",
      hasDefinedTerm: glosario.map(g => ({ "@type": "DefinedTerm", name: g.termino, description: g.def }))
    }
  });

  const lista = glosario.filter(g => `${g.termino} ${g.def}`.toLowerCase().includes(q.toLowerCase()));

  return (
    <>
      <SectionHeader title="Glosario de la NBA" subtitle={`${glosario.length} términos explicados en simple`} />
      <div className="search">
        <svg className="search-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
        <input className="search-input" type="search" placeholder="Buscar un término..." aria-label="Buscar un término" value={q} onChange={e => setQ(e.target.value)} />
      </div>
      {lista.length === 0 ? (
        <div className="empty-state"><strong>No encontramos ese término</strong>Probá con otra palabra.</div>
      ) : (
        <dl className="glossary">
          {lista.map(g => (
            <div key={g.termino} className="glossary-item" id={g.termino.toLowerCase().replace(/[^a-z0-9]+/g, "-")}>
              <dt>{g.termino}</dt>
              <dd>{g.def}</dd>
            </div>
          ))}
        </dl>
      )}
    </>
  );
}
