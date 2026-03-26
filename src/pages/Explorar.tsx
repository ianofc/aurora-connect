import MainLayout from "@/components/fox/MainLayout";
import { motion } from "framer-motion";
import { Search, Hash, TrendingUp } from "lucide-react";
import { useState } from "react";

const categories = ["Tudo", "Pessoas", "Posts", "Hashtags", "Vídeos"];

const exploreItems = [
  { img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=300", tag: "#Viagem" },
  { img: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=300", tag: "#Natureza" },
  { img: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=300", tag: "#Design" },
  { img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=300", tag: "#Paisagem" },
  { img: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=300", tag: "#Floresta" },
  { img: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=300", tag: "#Água" },
  { img: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=300", tag: "#Campo" },
  { img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300", tag: "#Retrato" },
  { img: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=300", tag: "#Montanha" },
];

const Explorar = () => {
  const [active, setActive] = useState("Tudo");
  const [query, setQuery] = useState("");

  return (
    <MainLayout>
      <div className="mb-6">
        <div className="relative mb-4">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Explorar Fox..."
            className="w-full h-10 pl-9 pr-4 rounded-xl glass text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`px-4 h-8 rounded-xl text-xs font-medium transition-all whitespace-nowrap ${active === c ? "aurora-gradient text-primary-foreground" : "glass text-muted-foreground hover:text-foreground"}`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {exploreItems.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="relative aspect-square rounded-xl overflow-hidden cursor-pointer group"
          >
            <img src={item.img} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-2">
              <span className="text-xs font-semibold flex items-center gap-1"><Hash size={10} />{item.tag}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </MainLayout>
  );
};

export default Explorar;
