import { TrendingUp, Hash } from "lucide-react";
import { motion } from "framer-motion";

const trends = [
  { tag: "#AuroraBoreal", posts: "12.8K" },
  { tag: "#TechNews", posts: "8.4K" },
  { tag: "#FoxSocial", posts: "6.2K" },
  { tag: "#DesignUI", posts: "5.1K" },
  { tag: "#Natureza", posts: "3.9K" },
];

const suggestions = [
  { name: "Julia Costa", handle: "@juliacosta", avatar: "https://i.pravatar.cc/40?img=5" },
  { name: "Carlos Mendes", handle: "@carlosm", avatar: "https://i.pravatar.cc/40?img=6" },
  { name: "Beatriz Lima", handle: "@bealima", avatar: "https://i.pravatar.cc/40?img=7" },
];

const IrisSidebar = () => (
  <div className="space-y-4 sticky top-20">
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="glass rounded-2xl p-4">
      <div className="flex items-center gap-2 mb-3">
        <TrendingUp size={16} className="text-primary" />
        <h3 className="font-display font-semibold text-sm aurora-gradient-text">Iris — Tendências</h3>
      </div>
      {trends.map((t, i) => (
        <div key={i} className="py-2 hover:bg-muted/30 rounded-lg px-2 cursor-pointer transition-colors">
          <div className="flex items-center gap-1.5">
            <Hash size={12} className="text-primary" />
            <span className="text-sm font-medium">{t.tag}</span>
          </div>
          <span className="text-[10px] text-muted-foreground ml-5">{t.posts} posts</span>
        </div>
      ))}
    </motion.div>

    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="glass rounded-2xl p-4">
      <h3 className="font-display font-semibold text-sm mb-3">Sugestões</h3>
      {suggestions.map((s, i) => (
        <div key={i} className="flex items-center gap-2 py-2">
          <img src={s.avatar} alt="" className="w-9 h-9 rounded-full" />
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold truncate">{s.name}</p>
            <p className="text-[10px] text-muted-foreground">{s.handle}</p>
          </div>
          <button className="px-3 h-7 rounded-lg text-[10px] font-semibold aurora-gradient text-primary-foreground">
            Seguir
          </button>
        </div>
      ))}
    </motion.div>
  </div>
);

export default IrisSidebar;
