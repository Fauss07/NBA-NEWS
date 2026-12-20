import equipos from "../data/Equipos";
import slugify from "./slug";

// "Los Angeles Lakers" -> "Lakers"
export const nombreCorto = (nombre) => nombre.split(" ").slice(-1)[0];

// ¿El texto menciona a alguno de los equipos favoritos?
export function mencionaFavorito(texto = "", favoritos = []) {
  if (!favoritos.length) return true;
  return equipos
    .filter(e => favoritos.includes(slugify(e.nombre)))
    .some(e => new RegExp(`\\b${nombreCorto(e.nombre)}\\b`, "i").test(texto));
}
