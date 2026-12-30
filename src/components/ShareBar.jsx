import { useState } from "react";
import { SITE_URL } from "../seo/site";

export default function ShareBar({ titulo, path }) {
  const [copiado, setCopiado] = useState(false);
  const url = `${SITE_URL}${path}`;
  const texto = encodeURIComponent(`${titulo} - NBA News`);
  const enlace = encodeURIComponent(url);

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch { /* sin permiso de portapapeles */ }
  };

  return (
    <div className="share-bar" role="group" aria-label="Compartir esta página">
      <span className="share-label">Compartir:</span>
      <a className="chip" href={`https://wa.me/?text=${texto}%20${enlace}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
      <a className="chip" href={`https://twitter.com/intent/tweet?text=${texto}&url=${enlace}`} target="_blank" rel="noopener noreferrer">X</a>
      <button type="button" className="chip" onClick={copiar}>{copiado ? "¡Copiado!" : "Copiar link"}</button>
    </div>
  );
}
