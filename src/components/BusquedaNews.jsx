import { useState, useEffect } from "react";
import SearchBar from "./SearchBar";
import SectionHeader from "./SectionHeader";
import useSeo from "../seo/useSeo";
import NewsList from "./NewsList";
import { Link } from "react-router-dom";
import EstadoCarga from "./EstadoCarga";
import { useFavoritos } from "../context/Favoritos";
import { mencionaFavorito } from "../utils/favoritos";
import { getNoticias } from "../services/espn";
import { guardarEnLocal, obtenerDeLocal } from "../utils/localStorage";
import { mostrarMensaje } from "../utils/alerts";
import { MENSAJES } from "../utils/messages";

export default function BusquedaNoticias() {
  useSeo({ title: "NBA News: noticias, resultados y equipos de la NBA", description: "Las últimas noticias de la NBA en español, resultados del día y ficha de los 30 equipos.", path: "/" });
  const [busqueda, setBusqueda] = useState("");
  const [historial, setHistorial] = useState([]);
  const [noticias, setNoticias] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(false);

  const cargar = () => {
    setCargando(true);
    setError(false);
    getNoticias()
      .then(setNoticias)
      .catch(() => setError(true))
      .finally(() => setCargando(false));
  };

  useEffect(cargar, []);

  useEffect(() => {
    const guardado = obtenerDeLocal("historial");
    if (guardado) setHistorial(JSON.parse(guardado));
  }, []);

  useEffect(() => {
    if (busqueda.trim()) guardarEnLocal("busqueda", busqueda);
  }, [busqueda]);

  const agregarABusquedas = (nuevo) => {
    if (!nuevo) {
      mostrarMensaje(MENSAJES.camposObligatorios, "error");
      return;
    }
    if (historial.includes(nuevo)) {
      mostrarMensaje("La búsqueda ya está en el historial", "info");
      return;
    }
    const nuevoHistorial = [nuevo, ...historial].slice(0, 5);
    setHistorial(nuevoHistorial);
    guardarEnLocal("historial", JSON.stringify(nuevoHistorial));
  };

  const limpiarHistorial = () => {
    setHistorial([]);
    guardarEnLocal("historial", JSON.stringify([]));
  };

  const { favoritos } = useFavoritos();
  const [soloFav, setSoloFav] = useState(false);

  const noticiasFiltradas = noticias.filter((n) =>
    n.title.toLowerCase().includes(busqueda.toLowerCase()) &&
    (!soloFav || mencionaFavorito(`${n.title} ${n.description}`, favoritos))
  );

  return (
    <>
      <SectionHeader title="Noticias" subtitle="Lo último de la NBA" />
      <nav className="filters" aria-label="Atajos">
        <Link className="chip" to="/hoy">Resumen del día</Link>
        <Link className="chip" to="/lideres">Líderes</Link>
        <Link className="chip" to="/playoffs">Playoffs</Link>
      </nav>
      <SearchBar
        busqueda={busqueda}
        setBusqueda={setBusqueda}
        historial={historial}
        onSeleccionarBusqueda={setBusqueda}
        onNuevaBusqueda={agregarABusquedas}
        onLimpiarHistorial={limpiarHistorial}
      />
      {favoritos.length > 0 && (
        <div className="filters">
          <button type="button" className={`chip ${soloFav ? "active" : ""}`} aria-pressed={soloFav} onClick={() => setSoloFav(!soloFav)}>
            Solo mis equipos
          </button>
        </div>
      )}
      <EstadoCarga cargando={cargando} error={error} onReintentar={cargar} alto={300}>
        <NewsList noticias={noticiasFiltradas} />
      </EstadoCarga>
    </>
  );
}
