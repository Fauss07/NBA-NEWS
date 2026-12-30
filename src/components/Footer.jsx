import { Link } from "react-router-dom"

const Footer = () => {
  return (
    <footer className="footer">
      <nav className="footer-links" aria-label="Información del sitio">
        <Link to="/quienes-somos">Quiénes somos</Link>
        <Link to="/guia">Guías</Link>
        <Link to="/hoy">Resumen del día</Link>
        <Link to="/lideres">Líderes</Link>
        <Link to="/glosario">Glosario</Link>
        <Link to="/playoffs">Playoffs</Link>
        <Link to="/comparar">Comparador</Link>
        <Link to="/contacto">Contacto</Link>
        <Link to="/privacidad">Privacidad</Link>
      </nav>
      <p>© {new Date().getFullYear()} NBA News. No afiliado a la NBA ni a sus equipos.</p>
    </footer>
  )
}

export default Footer
