import { capitalize } from "../utils/capitalize";

export default function JugadorItem({ jug, onEditar, onEliminar }) {
  return (
    <li className="player">
      <span className="player-avatar" aria-hidden="true">
        {jug.nombre.charAt(0).toUpperCase()}
      </span>
      <span className="player-info">
        <strong className="player-name">{capitalize(jug.nombre)}</strong>
        {jug.equipo && <span className="player-meta">{capitalize(jug.equipo)}</span>}
      </span>
      {jug.posicion && <span className="tag">{jug.posicion}</span>}
      <span className="player-actions">
        <button type="button" className="icon-btn" aria-label={`Editar a ${jug.nombre}`} onClick={onEditar}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4z" />
            <path d="m13.5 6.5 4 4" />
          </svg>
        </button>
        <button type="button" className="icon-btn danger" aria-label={`Eliminar a ${jug.nombre}`} onClick={onEliminar}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 7h16M10 11v6M14 11v6" />
            <path d="M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3" />
          </svg>
        </button>
      </span>
    </li>
  );
}
