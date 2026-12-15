import { useEffect } from "react";

export default function Modal({ abierto, onClose, children }) {
  // Cerrar con la tecla Escape
  useEffect(() => {
    if (!abierto) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [abierto, onClose]);

  if (!abierto) return null;
  return (
    <div className="modal-form" onClick={onClose}>
      <div
        className="modal-contenido-form"
        role="dialog"
        aria-modal="true"
        onClick={e => e.stopPropagation()}
      >
        <button type="button" className="modal-close" aria-label="Cerrar" onClick={onClose}>
          ✕
        </button>
        {children}
      </div>
    </div>
  );
}
