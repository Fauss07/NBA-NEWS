import React from 'react'
import { useLocation } from 'react-router-dom'
import NavButton from './NavButton'

const items = [
  {
    to: "/",
    label: "Noticias",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 5h13a1 1 0 0 1 1 1v13H6a2 2 0 0 1-2-2V5z" />
        <path d="M18 9h2v8a2 2 0 0 1-2 2" />
        <path d="M8 9h6M8 13h6" />
      </svg>
    )
  },
  {
    to: "/resultados",
    label: "Resultados",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3v18" />
        <path d="M5.6 5.6c3.5 3 3.5 10.8 0 12.8M18.4 5.6c-3.5 3-3.5 10.8 0 12.8" />
      </svg>
    )
  },
  {
    to: "/posiciones",
    label: "Posiciones",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
      </svg>
    )
  },
  {
    to: "/equipos",
    label: "Equipos",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="9" cy="8" r="3.2" />
        <path d="M3 19c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5" />
        <circle cx="17" cy="9" r="2.5" />
        <path d="M17 14c2.5 0 4.5 1.7 4.5 4.5" />
      </svg>
    )
  },
  {
    to: "/guia",
    label: "Guía",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3V4z" />
        <path d="M5 17a3 3 0 0 1 3-3h11M9 8h6" />
      </svg>
    )
  },
  {
    to: "/equipo-ideal",
    label: "Mi equipo",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3z" />
      </svg>
    )
  }
]

const BotonNav = () => {
  const { pathname } = useLocation()
  const activo = (to) => (to === "/" ? pathname === "/" : pathname.startsWith(to))

  return (
    <nav className='nav-buttons-container' aria-label="Navegación principal">
      {items.map(item => (
        <NavButton
          key={item.to}
          to={item.to}
          label={item.label}
          icon={item.icon}
          isActive={activo(item.to)}
        />
      ))}
    </nav>
  )
}

export default BotonNav
