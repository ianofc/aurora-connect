import MainLayout from "@/components/fox/MainLayout";
import { Bell, Heart, MessageCircle, UserPlus, Share2 } from "lucide-react";
import { motion } from "framer-motion";

const notifs = [
  { id: 1, type: "like", icon: Heart, user: "Ana Silva", avatar: "https://i.pravatar.cc/40?img=1", message: "curtiu sua foto", time: "2min", unread: true },
  { id: 2, type: "comment", icon: MessageCircle, user: "Pedro Lima", avatar: "https://i.pravatar.cc/40?img=2", message: "comentou: \"Incrível! 🔥\"", time: "5min", unread: true },
  { id: 3, type: "follow", icon: UserPlus, user: "Maria Santos", avatar: "https://i.pravatar.cc/40?img=3", message: "começou a seguir você", time: "15min", unread: true },
  { id: 4, type: "share", icon: Share2, user: "Lucas Oliveira", avatar: "https://i.pravatar.cc/40?img=4", message: "compartilhou seu post", time: "1h", unread: false },
  { id: 5, type: "like", icon: Heart, user: "Julia Costa", avatar: "https://i.pravatar.cc/40?img=5", message: "curtiu seu story", time: "2h", unread: false },
  { id: 6, type: "follow", icon: UserPlus, user: "Carlos Mendes", avatar: "https://i.pravatar.cc/40?img=6", message: "começou a seguir você", time: "3h", unread: false },
];

const Notificacoes = () => (
  <MainLayout>
    <h2 className="font-display font-bold text-xl mb-4 flex items-center gap-2"><Bell size={20} className="text-primary" /> Notificações</h2>
    <div className="space-y-2">
      {notifs.map((n, i) => (
        <motion.div
          key={n.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.05 }}
          className={`flex items-center gap-3 p-3 glass rounded-xl cursor-pointer hover:bg-primary/5 transition-colors ${n.unread ? "border-l-2 border-primary" : ""}`}
        >
          <div className="relative">
            <img src={n.avatar} alt="" className="w-10 h-10 rounded-full" />
            <div className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full aurora-gradient flex items-center justify-center">
              <n.icon size={10} className="text-primary-foreground" />
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs"><span className="font-semibold">{n.user}</span> {n.message}</p>
            <p className="text-[10px] text-muted-foreground mt-0.5">{n.time}</p>
          </div>
          {n.unread && <div className="w-2 h-2 rounded-full aurora-gradient flex-shrink-0" />}
        </motion.div>
      ))}
    </div>
  </MainLayout>
);

export default Notificacoes;
