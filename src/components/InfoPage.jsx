import SectionHeader from "./SectionHeader";
import useSeo from "../seo/useSeo";

// Plantilla simple para las páginas informativas (Quiénes somos, Contacto, Privacidad)
export default function InfoPage({ titulo, descripcion, path, children }) {
  useSeo({ title: titulo, description: descripcion, path });
  return (
    <article className="team-page">
      <SectionHeader title={titulo} />
      <div className="panel prose">{children}</div>
    </article>
  );
}
