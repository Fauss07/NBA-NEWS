import { Link } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

export default function NavButton({ label, icon, isActive, to }) {
  return (
    <Link
      to={to}
      className={`nav-button ${isActive ? "active" : ""}`}
      aria-current={isActive ? "page" : undefined}
    >
      {isActive && (
        <motion.span
          layoutId="nav-pill"
          className="nav-pill"
          transition={{ type: "spring", stiffness: 500, damping: 36 }}
        />
      )}
      {icon}
      <span className="nav-label">{label}</span>
    </Link>
  );
}
