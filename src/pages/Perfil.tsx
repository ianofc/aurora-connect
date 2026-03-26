import MainLayout from "@/components/fox/MainLayout";
import { motion } from "framer-motion";
import { Camera, MapPin, LinkIcon, Calendar, Users, Heart, Star, UserPlus, Settings } from "lucide-react";
import { useState } from "react";

const connectionCategories = [
  { label: "Seguidores", count: 12800 },
  { label: "Seguindo", count: 890 },
  { label: "Amigos", count: 342 },
  { label: "Família", count: 28 },
  { label: "Íntimos", count: 15 },
  { label: "Match", count: 8 },
];

const recentMedia = [
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=200",
  "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=200",
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=200",
  "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=200",
];

const userPosts = [
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=300",
  "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=300",
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=300",
  "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=300",
  "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=300",
  "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=300",
];

const tabs = ["Posts", "Reels", "Mídias", "Curtidas"];

const Perfil = () => {
  const [activeTab, setActiveTab] = useState("Posts");

  return (
    <MainLayout>
      {/* Cover */}
      <div className="relative rounded-2xl overflow-hidden mb-4 h-48">
        <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800" alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
        <button className="absolute top-3 right-3 glass px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5">
          <Camera size={12} /> Editar capa
        </button>
      </div>

      {/* Avatar + Recent Media */}
      <div className="flex items-end gap-3 -mt-12 mb-4 px-4 relative z-10">
        <div className="story-ring">
          <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-background">
            <img src="https://i.pravatar.cc/100?img=0" alt="" className="w-full h-full object-cover" />
          </div>
        </div>
        {recentMedia.map((img, i) => (
          <div key={i} className="w-12 h-12 rounded-full overflow-hidden border-2 border-background shadow-lg hidden sm:block">
            <img src={img} alt="" className="w-full h-full object-cover" />
          </div>
        ))}
      </div>

      {/* Info */}
      <div className="px-4 mb-4">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h1 className="font-display font-bold text-xl">Seu Nome</h1>
            <p className="text-xs text-muted-foreground">@seunome</p>
          </div>
          <div className="flex gap-2">
            <button className="px-4 h-8 rounded-xl aurora-gradient text-primary-foreground text-xs font-semibold">Editar Perfil</button>
            <button className="nav-icon !p-2"><Settings size={16} /></button>
          </div>
        </div>
        <p className="text-sm mb-2">✨ Criador de conteúdo | Amante da natureza | Fox lover 🦊</p>
        <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><MapPin size={12} /> São Paulo, BR</span>
          <span className="flex items-center gap-1"><LinkIcon size={12} /> fox.social/seunome</span>
          <span className="flex items-center gap-1"><Calendar size={12} /> Entrou em Mar 2025</span>
        </div>
      </div>

      {/* Connections */}
      <div className="flex gap-2 overflow-x-auto pb-2 px-4 mb-4">
        {connectionCategories.map((cat) => (
          <button key={cat.label} className="glass px-3 py-2 rounded-xl text-center min-w-[80px] hover:bg-primary/5 transition-colors flex-shrink-0">
            <p className="font-display font-bold text-sm">{cat.count >= 1000 ? (cat.count / 1000).toFixed(1) + "K" : cat.count}</p>
            <p className="text-[10px] text-muted-foreground">{cat.label}</p>
          </button>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border/30 mb-4">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setActiveTab(t)}
            className={`flex-1 py-2.5 text-xs font-medium transition-all relative ${activeTab === t ? "text-primary" : "text-muted-foreground"}`}
          >
            {t}
            {activeTab === t && <motion.div layoutId="profile-tab" className="absolute bottom-0 left-0 right-0 h-0.5 aurora-gradient rounded-full" />}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-3 gap-1.5">
        {userPosts.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="aspect-square rounded-xl overflow-hidden cursor-pointer group"
          >
            <img src={img} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
          </motion.div>
        ))}
      </div>
    </MainLayout>
  );
};

export default Perfil;
