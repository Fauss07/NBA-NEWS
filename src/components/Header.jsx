// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion"

const hoy = new Date().toLocaleDateString("es-AR", {
  weekday: "long",
  day: "numeric",
  month: "long"
})

const Header = () => (
  <header className="Header">
    <motion.div
      className="brand"
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <img src="/icons/logo.webp" alt="" className="brand-logo" width="56" height="56" />
      <div className="brand-text">
        <p className="brand-name">NBA <span>NEWS</span></p>
        <p className="brand-date">{hoy}</p>
      </div>
    </motion.div>
  </header>
)

export default Header
