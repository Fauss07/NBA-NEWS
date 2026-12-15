import { MENSAJES } from "../utils/messages";

export default function FormJugador({
  nuevoJugador,
  manejarCambio,
  errores,
  mensaje,
  onSubmit,
  editando
}) {
  return (
    <form className="player-form panel" onSubmit={onSubmit}>
      {mensaje && <p className="mensaje">{mensaje}</p>}
      <div className="field-group">
        <input
          className="field"
          type="text"
          name="nombre"
          placeholder="Nombre del jugador"
          aria-label="Nombre del jugador"
          value={nuevoJugador.nombre}
          onChange={manejarCambio}
        />
        {errores.nombre && <p className="error">{MENSAJES.camposObligatorios}</p>}
      </div>
      <div className="field-group">
        <input
          className="field"
          type="text"
          name="equipo"
          placeholder="Equipo"
          aria-label="Equipo"
          value={nuevoJugador.equipo}
          onChange={manejarCambio}
        />
        {errores.equipo && <p className="error">{MENSAJES.camposObligatorios}</p>}
      </div>
      <div className="field-group">
        <input
          className="field"
          type="text"
          name="posicion"
          placeholder="Posición"
          aria-label="Posición"
          value={nuevoJugador.posicion}
          onChange={manejarCambio}
        />
        {errores.posicion && <p className="error">{MENSAJES.camposObligatorios}</p>}
      </div>
      <button className="btn btn-primary" type="submit">
        {editando !== null ? "Guardar" : "Agregar"}
      </button>
    </form>
  );
}
