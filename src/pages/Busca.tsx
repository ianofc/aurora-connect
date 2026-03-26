import MainLayout from "@/components/fox/MainLayout";
import { Search, Hash, Users, FileText, TrendingUp } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

const filters = ["Tudo", "Pessoas", "Posts", "Hashtags"];

const results = {
  people: [
    { name: "Ana Silva", handle: "@anasilva", avatar: "https://i.pravatar.cc/40?img=1", followers: "12.8K" },
    { name: "Pedro Lima", handle: "@pedrolima", avatar: "https://i.pravatar.cc/40?img=2", followers: "5.4K" },
    { name: "Maria Santos", handle: "@mariasantos", avatar: "https://i.pravatar.cc/40?img=3", followers: "8.9K" },
  ],
  hashtags: [
    { tag: "#FoxSocial", posts: "45.2K" },
    { tag: "#AuroraDesign", posts: "12.1K" },
    { tag: "#Natureza", posts: "89.3K" },
  ],
};

const Busca = () => {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("Tudo");

  return (
    <MainLayout>
      <div className="mb-6">
        <div className="relative mb-4">
          <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar pessoas, posts, hashtags..."
            className="w-full h-11 pl-10 pr-4 rounded-2xl glass text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            autoFocus
          />
        </div>
        <div className="flex gap-2">
          {filters.map((f) => (
            <button key={f} onClick={() => setActiveFilter(f)} className={`px-4 h-8 rounded-xl text-xs font-medium transition-all ${activeFilter === f ? "aurora-gradient text-primary-foreground" : "glass text-muted-foreground"}`}>
              {f}
            </button>
          ))}
        </div>
      </div>

      {(activeFilter === "Tudo" || activeFilter === "Pessoas") && (
        <div className="mb-6">
          <h3 className="text-xs font-semibold text-muted-foreground mb-2 flex items-center gap-1"><Users size={12} /> Pessoas</h3>
          {results.people.map((p, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }} className="flex items-center gap-3 p-3 glass rounded-xl mb-2 cursor-pointer hover:bg-primary/5 transition-colors">
              <img src={p.avatar} alt="" className="w-10 h-10 rounded-full" />
              <div className="flex-1"><p className="text-sm font-semibold">{p.name}</p><p className="text-xs text-muted-foreground">{p.handle} · {p.followers} seguidores</p></div>
              <button className="px-3 h-7 rounded-lg aurora-gradient text-primary-foreground text-[10px] font-semibold">Seguir</button>
            </motion.div>
          ))}
        </div>
      )}

      {(activeFilter === "Tudo" || activeFilter === "Hashtags") && (
        <div>
          <h3 className="text-xs font-semibold text-muted-foreground mb-2 flex items-center gap-1"><Hash size={12} /> Hashtags em alta</h3>
          {results.hashtags.map((h, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }} className="flex items-center gap-3 p-3 glass rounded-xl mb-2 cursor-pointer hover:bg-primary/5 transition-colors">
              <div className="w-10 h-10 rounded-xl aurora-gradient flex items-center justify-center"><Hash size={18} className="text-primary-foreground" /></div>
              <div className="flex-1"><p className="text-sm font-semibold">{h.tag}</p><p className="text-xs text-muted-foreground">{h.posts} posts</p></div>
              <TrendingUp size={16} className="text-primary" />
            </motion.div>
          ))}
        </div>
      )}
    </MainLayout>
  );
};

export default Busca;
