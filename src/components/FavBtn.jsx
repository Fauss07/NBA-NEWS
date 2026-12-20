import { useFavoritos } from "../context/Favoritos";

export default function FavBtn({ slug, nombre, className = "" }) {
  const { esFavorito, alternar } = useFavoritos();
  const activo = esFavorito(slug);
  return (
    <button
      type="button"
      className={`fav-btn ${activo ? "active" : ""} ${className}`}
      aria-pressed={activo}
      aria-label={activo ? `Quitar a ${nombre} de favoritos` : `Agregar a ${nombre} a favoritos`}
      onClick={() => alternar(slug)}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3z" />
      </svg>
    </button>
  );
}
