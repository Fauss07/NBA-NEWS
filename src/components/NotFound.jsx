import { Link } from "react-router-dom";
import useSeo from "../seo/useSeo";

export default function NotFound() {
  useSeo({ title: "Página no encontrada", description: "La página que buscás no existe.", path: "/404", noindex: true });
  return (
    <div className="empty-state">
      <strong>Esta página no existe</strong>
      <Link className="card-link" to="/">Volver al inicio →</Link>
    </div>
  );
}
