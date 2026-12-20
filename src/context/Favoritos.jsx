import { createContext, useContext, useState, useEffect, useCallback } from "react";

const Ctx = createContext({ favoritos: [], alternar: () => {}, esFavorito: () => false });
const KEY = "nba-favoritos";

function leer() {
  try {
    const v = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

// Guarda los equipos favoritos en el navegador del visitante (no se envían a ningún servidor).
export function FavoritosProvider({ children }) {
  const [favoritos, setFavoritos] = useState(leer);

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(favoritos)); } catch { /* sin almacenamiento */ }
  }, [favoritos]);

  const alternar = useCallback((slug) => {
    setFavoritos(f => (f.includes(slug) ? f.filter(x => x !== slug) : [...f, slug]));
  }, []);

  return (
    <Ctx.Provider value={{ favoritos, alternar, esFavorito: (s) => favoritos.includes(s) }}>
      {children}
    </Ctx.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useFavoritos = () => useContext(Ctx);
