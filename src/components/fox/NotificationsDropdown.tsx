import { motion } from "framer-motion";
import { Heart, MessageCircle, UserPlus, Share2 } from "lucide-react";

const notifications = [
  { id: 1, type: "like", user: "Ana Silva", message: "curtiu sua foto", time: "2min", icon: Heart },
  { id: 2, type: "comment", user: "Pedro Lima", message: "comentou no seu post", time: "5min", icon: MessageCircle },
  { id: 3, type: "follow", user: "Maria Santos", message: "começou a seguir você", time: "15min", icon: UserPlus },
  { id: 4, type: "share", user: "Lucas Oliveira", message: "compartilhou seu reel", time: "1h", icon: Share2 },
  { id: 5, type: "like", user: "Julia Costa", message: "curtiu seu story", time: "2h", icon: Heart },
];

const NotificationsDropdown = ({ onClose }: { onClose: () => void }) => (
  <motion.div
    initial={{ opacity: 0, y: -10, scale: 0.95 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, y: -10, scale: 0.95 }}
    transition={{ duration: 0.2 }}
    className="absolute right-0 top-12 w-80 glass rounded-2xl overflow-hidden z-50"
  >
    <div className="p-3 border-b border-border/50">
      <h3 className="font-display font-semibold text-sm">Notificações</h3>
    </div>
    <div className="max-h-80 overflow-y-auto">
      {notifications.map((n) => (
        <div key={n.id} className="flex items-center gap-3 p-3 hover:bg-muted/30 transition-colors cursor-pointer">
          <div className="w-8 h-8 rounded-full aurora-gradient flex items-center justify-center flex-shrink-0">
            <n.icon size={14} className="text-primary-foreground" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs"><span className="font-semibold">{n.user}</span> {n.message}</p>
            <p className="text-[10px] text-muted-foreground mt-0.5">{n.time}</p>
          </div>
        </div>
      ))}
    </div>
  </motion.div>
);

export default NotificationsDropdown;
