import { useState } from "react";

// Muestra el logo; si no carga, muestra la sigla con el color del equipo.
export default function TeamLogo({ equipo, className, alt = "" }) {
  const [falla, setFalla] = useState(false);
  if (falla || !equipo.logo) {
    return <span className={`logo-fallback ${className || ""}`} style={{ "--team": equipo.color }}>{equipo.sigla}</span>;
  }
  return <img src={equipo.logo} alt={alt} className={className} loading="lazy" onError={() => setFalla(true)} />;
}
