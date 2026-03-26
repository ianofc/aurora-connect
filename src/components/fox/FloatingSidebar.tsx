import { Home, Compass, Tv, MessageCircle, User, Settings, Bell, Search, Users, Film } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";

const navItems = [
  { icon: Home, path: "/", label: "Momentos" },
  { icon: Compass, path: "/explorar", label: "Explorar" },
  { icon: Film, path: "/reels", label: "Reels" },
  { icon: Tv, path: "/canal", label: "Canal" },
  { icon: Users, path: "/comunidades", label: "Comunidades" },
  { icon: MessageCircle, path: "/gaia", label: "Gaia" },
  { icon: Bell, path: "/notificacoes", label: "Notificações" },
  { icon: Search, path: "/busca", label: "Busca" },
  { icon: User, path: "/perfil", label: "Perfil" },
  { icon: Settings, path: "/configuracoes", label: "Config" },
];

const FloatingSidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <motion.nav
      initial={{ x: -80, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="floating-sidebar"
    >
      <div className="mb-3 aurora-gradient-text font-display font-bold text-lg select-none">F</div>
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <motion.button
            key={item.path}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate(item.path)}
            className={`nav-icon relative ${isActive ? "active" : ""}`}
            title={item.label}
          >
            <item.icon size={20} />
            {isActive && (
              <motion.div
                layoutId="nav-indicator"
                className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-4 rounded-full bg-primary"
                transition={{ type: "spring", bounce: 0.3, duration: 0.5 }}
              />
            )}
          </motion.button>
        );
      })}
    </motion.nav>
  );
};

export default FloatingSidebar;
