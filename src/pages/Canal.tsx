import MainLayout from "@/components/fox/MainLayout";
import { motion } from "framer-motion";
import { Radio, Users, Gift, Eye, Play, Crown, Coins } from "lucide-react";
import { useState } from "react";

const lives = [
  { id: 1, user: "Ana Silva", avatar: "https://i.pravatar.cc/40?img=1", title: "Design ao vivo! 🎨", viewers: 1240, thumbnail: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400", isLive: true },
  { id: 2, user: "Pedro Lima", avatar: "https://i.pravatar.cc/40?img=2", title: "Conversando sobre Tech", viewers: 890, thumbnail: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=400", isLive: true },
  { id: 3, user: "Maria Santos", avatar: "https://i.pravatar.cc/40?img=3", title: "Yoga matinal 🧘", viewers: 456, thumbnail: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400", isLive: true },
  { id: 4, user: "Lucas Oliveira", avatar: "https://i.pravatar.cc/40?img=4", title: "Gaming session 🎮", viewers: 2100, thumbnail: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400", isLive: true },
  { id: 5, user: "Julia Costa", avatar: "https://i.pravatar.cc/40?img=5", title: "Música ao vivo 🎵", viewers: 678, thumbnail: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=400", isLive: true },
  { id: 6, user: "Carlos Mendes", avatar: "https://i.pravatar.cc/40?img=6", title: "Cozinhando juntos 🍳", viewers: 345, thumbnail: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=400", isLive: true },
];

const gifts = [
  { name: "Estrela", icon: "⭐", coins: 10 },
  { name: "Coração", icon: "❤️", coins: 50 },
  { name: "Diamante", icon: "💎", coins: 100 },
  { name: "Coroa", icon: "👑", coins: 500 },
  { name: "Foguete", icon: "🚀", coins: 1000 },
];

const Canal = () => {
  const [selectedLive, setSelectedLive] = useState<typeof lives[0] | null>(null);
  const [showGifts, setShowGifts] = useState(false);
  const [coins] = useState(2500);

  return (
    <MainLayout>
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Radio size={20} className="text-red-500 animate-pulse" />
            <h2 className="font-display font-bold text-lg aurora-gradient-text">Canal</h2>
          </div>
          <div className="flex items-center gap-2">
            <div className="glass px-3 py-1.5 rounded-lg flex items-center gap-1.5 text-xs">
              <Coins size={14} className="text-yellow-500" />
              <span className="font-semibold">{coins.toLocaleString()}</span>
            </div>
            <button className="px-4 h-8 rounded-xl aurora-gradient text-primary-foreground text-xs font-semibold">
              Iniciar Live
            </button>
          </div>
        </div>
      </div>

      {selectedLive ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6">
          <div className="relative rounded-2xl overflow-hidden aspect-video glass">
            <img src={selectedLive.thumbnail} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
            <div className="absolute top-3 left-3 flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-lg bg-red-500 text-[10px] font-bold text-primary-foreground flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-primary-foreground animate-pulse" /> AO VIVO
              </span>
              <span className="px-2 py-0.5 rounded-lg glass text-[10px] font-medium flex items-center gap-1">
                <Eye size={10} /> {selectedLive.viewers.toLocaleString()}
              </span>
            </div>
            <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
              <div className="flex items-center gap-2">
                <img src={selectedLive.avatar} alt="" className="w-8 h-8 rounded-full border-2 border-background" />
                <div>
                  <p className="text-xs font-bold text-primary-foreground drop-shadow">{selectedLive.user}</p>
                  <p className="text-[10px] text-primary-foreground/70">{selectedLive.title}</p>
                </div>
              </div>
              <button onClick={() => setShowGifts(!showGifts)} className="w-10 h-10 rounded-full aurora-gradient flex items-center justify-center">
                <Gift size={18} className="text-primary-foreground" />
              </button>
            </div>
          </div>

          {showGifts && (
            <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="glass rounded-2xl p-3 mt-2">
              <p className="text-xs font-semibold mb-2">Enviar Presente</p>
              <div className="flex gap-2">
                {gifts.map((g) => (
                  <button key={g.name} className="flex-1 glass rounded-xl p-2 text-center hover:bg-primary/5 transition-colors">
                    <span className="text-xl">{g.icon}</span>
                    <p className="text-[9px] text-muted-foreground mt-0.5">{g.coins} 🪙</p>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          <button onClick={() => setSelectedLive(null)} className="mt-2 text-xs text-muted-foreground hover:text-foreground">← Voltar</button>
        </motion.div>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {lives.map((live, i) => (
            <motion.div
              key={live.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              onClick={() => setSelectedLive(live)}
              className="glass rounded-2xl overflow-hidden cursor-pointer group"
            >
              <div className="relative aspect-video">
                <img src={live.thumbnail} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
                <div className="absolute top-2 left-2 flex items-center gap-1.5">
                  <span className="px-1.5 py-0.5 rounded bg-red-500 text-[8px] font-bold text-primary-foreground">LIVE</span>
                  <span className="px-1.5 py-0.5 rounded glass text-[8px] flex items-center gap-0.5"><Eye size={8} /> {live.viewers}</span>
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-10 h-10 rounded-full aurora-gradient flex items-center justify-center">
                    <Play size={16} className="text-primary-foreground ml-0.5" />
                  </div>
                </div>
              </div>
              <div className="p-2.5 flex items-center gap-2">
                <img src={live.avatar} alt="" className="w-7 h-7 rounded-full" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold truncate">{live.user}</p>
                  <p className="text-[10px] text-muted-foreground truncate">{live.title}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </MainLayout>
  );
};

export default Canal;
