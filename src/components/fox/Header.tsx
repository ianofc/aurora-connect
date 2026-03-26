import { Bell, Moon, Sun, Search } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import NotificationsDropdown from "./NotificationsDropdown";

const Header = () => {
  const { theme, toggleTheme } = useTheme();
  const [showNotifications, setShowNotifications] = useState(false);
  const [unreadCount] = useState(5);

  return (
    <header className="glass fixed top-0 left-0 right-0 z-50 h-14 flex items-center justify-between px-6">
      <div className="flex items-center gap-2">
        <span className="aurora-gradient-text font-display font-bold text-xl tracking-tight">Fox</span>
      </div>

      <div className="flex-1 max-w-md mx-auto">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Buscar no Fox..."
            className="w-full h-9 pl-9 pr-4 rounded-xl bg-muted/50 border-0 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all placeholder:text-muted-foreground"
          />
        </div>
      </div>

      <div className="flex items-center gap-1">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleTheme}
          className="nav-icon"
        >
          <AnimatePresence mode="wait">
            {theme === "light" ? (
              <motion.div key="moon" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                <Moon size={18} />
              </motion.div>
            ) : (
              <motion.div key="sun" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                <Sun size={18} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>

        <div className="relative">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowNotifications(!showNotifications)}
            className="nav-icon relative"
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full aurora-gradient text-[10px] font-bold flex items-center justify-center text-primary-foreground">
                {unreadCount}
              </span>
            )}
          </motion.button>
          <AnimatePresence>
            {showNotifications && <NotificationsDropdown onClose={() => setShowNotifications(false)} />}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
};

export default Header;
