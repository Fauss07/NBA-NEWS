import './App.css'
import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header'
import BottomNav from "./components/BotonNav";
import Scores from './components/Score';
import Footer from './components/Footer';
import BusquedaNoticias from './components/BusquedaNews';
import EquipoIdeal from './components/Equipo-Ideal';
import Equipos from './components/Equipos';
import TeamPage from './components/TeamPage';
import Posiciones from './components/Posiciones';
import Guias from './components/Guias';
import GuiaPage from './components/GuiaPage';
import QuienesSomos from './components/QuienesSomos';
import Contacto from './components/Contacto';
import Privacidad from './components/Privacidad';
import Glosario from './components/Glosario';
import Comparador from './components/Comparador';
import Playoffs from './components/Playoffs';
import Hoy from './components/Hoy';
import Lideres from './components/Lideres';
import NotFound from './components/NotFound';
// eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from "framer-motion";

const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 }
};

function App() {
  const location = useLocation();

  // Al cambiar de página, volver arriba
  useEffect(() => { window.scrollTo(0, 0); }, [location.pathname]);

  return (
    <div className='app-contenedor'>
      <Header />
      <BottomNav />
      <main className="main-content">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.2 }}
          >
            <Routes location={location}>
              <Route path="/" element={<BusquedaNoticias />} />
              <Route path="/resultados" element={<Scores />} />
              <Route path="/posiciones" element={<Posiciones />} />
              <Route path="/equipos" element={<Equipos />} />
              <Route path="/equipos/:slug" element={<TeamPage />} />
              <Route path="/guia" element={<Guias />} />
              <Route path="/guia/:slug" element={<GuiaPage />} />
              <Route path="/equipo-ideal" element={<EquipoIdeal />} />
              <Route path="/quienes-somos" element={<QuienesSomos />} />
              <Route path="/contacto" element={<Contacto />} />
              <Route path="/privacidad" element={<Privacidad />} />
              <Route path="/glosario" element={<Glosario />} />
              <Route path="/comparar" element={<Comparador />} />
              <Route path="/playoffs" element={<Playoffs />} />
              <Route path="/hoy" element={<Hoy />} />
              <Route path="/lideres" element={<Lideres />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  )
}

export default App
