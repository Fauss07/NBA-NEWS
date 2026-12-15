// Muestra "cargando" (skeletons), error con reintento, o el contenido.
export default function EstadoCarga({ cargando, error, onReintentar, alto = 220, cantidad = 6, children }) {
  if (cargando) {
    return (
      <div className="skeleton-grid" aria-busy="true">
        {Array.from({ length: cantidad }).map((_, i) => (
          <div key={i} className="skeleton" style={{ height: alto }} />
        ))}
      </div>
    );
  }
  if (error) {
    return (
      <div className="empty-state">
        <strong>No pudimos cargar los datos</strong>
        Revisá tu conexión e intentá de nuevo.
        <div style={{ marginTop: "1rem" }}>
          <button className="btn btn-primary" onClick={onReintentar}>Reintentar</button>
        </div>
      </div>
    );
  }
  return children;
}
