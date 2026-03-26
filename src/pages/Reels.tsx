import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, MessageCircle, Share2, Bookmark, MoreHorizontal, BadgeCheck, Music2, Volume2, VolumeX, ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface Reel {
  id: number;
  user: { name: string; avatar: string; verified: boolean; handle: string };
  video: string;
  poster: string;
  description: string;
  music: string;
  likes: number;
  comments: number;
  shares: number;
  liked: boolean;
  saved: boolean;
}

const reelsData: Reel[] = [
  {
    id: 1,
    user: { name: "Ana Silva", avatar: "https://i.pravatar.cc/40?img=1", verified: true, handle: "anasilva" },
    video: "",
    poster: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400&h=700&fit=crop",
    description: "O pôr do sol mais lindo que já vi ✨ #natureza #sunset",
    music: "♪ Sunset Vibes - Chill Mix",
    likes: 24500, comments: 890, shares: 234, liked: false, saved: false,
  },
  {
    id: 2,
    user: { name: "Pedro Lima", avatar: "https://i.pravatar.cc/40?img=2", verified: false, handle: "pedrolima" },
    video: "",
    poster: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&h=700&fit=crop",
    description: "Explorando novas trilhas 🌄 #aventura #trekking",
    music: "♪ Adventure Awaits - Epic",
    likes: 18200, comments: 456, shares: 178, liked: false, saved: false,
  },
  {
    id: 3,
    user: { name: "Maria Santos", avatar: "https://i.pravatar.cc/40?img=3", verified: true, handle: "mariasantos" },
    video: "",
    poster: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=400&h=700&fit=crop",
    description: "Receita deliciosa pra hoje 🍳 #cooking #food",
    music: "♪ Good Morning - Acoustic",
    likes: 31000, comments: 1200, shares: 567, liked: false, saved: false,
  },
  {
    id: 4,
    user: { name: "Lucas Oliveira", avatar: "https://i.pravatar.cc/40?img=4", verified: false, handle: "lucasoliv" },
    video: "",
    poster: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=400&h=700&fit=crop",
    description: "A floresta tem sua própria música 🌿 #forest #nature",
    music: "♪ Forest Sounds - Ambient",
    likes: 12800, comments: 345, shares: 123, liked: false, saved: false,
  },
  {
    id: 5,
    user: { name: "Julia Costa", avatar: "https://i.pravatar.cc/40?img=5", verified: true, handle: "juliacosta" },
    video: "",
    poster: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=400&h=700&fit=crop",
    description: "Yoga ao ar livre 🧘‍♀️ #yoga #wellness",
    music: "♪ Zen Mode - Meditation",
    likes: 9400, comments: 210, shares: 89, liked: false, saved: false,
  },
];

const formatCount = (n: number) => (n >= 1000 ? (n / 1000).toFixed(1) + "K" : n.toString());

const Reels = () => {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [reels, setReels] = useState(reelsData);
  const [muted, setMuted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [likeAnim, setLikeAnim] = useState<number | null>(null);

  const handleScroll = () => {
    if (!containerRef.current) return;
    const scrollTop = containerRef.current.scrollTop;
    const height = containerRef.current.clientHeight;
    const newIndex = Math.round(scrollTop / height);
    if (newIndex !== currentIndex) setCurrentIndex(newIndex);
  };

  const toggleLike = (id: number) => {
    setLikeAnim(id);
    setReels((prev) => prev.map((r) => r.id === id ? { ...r, liked: !r.liked, likes: r.liked ? r.likes - 1 : r.likes + 1 } : r));
    setTimeout(() => setLikeAnim(null), 600);
  };

  const toggleSave = (id: number) => {
    setReels((prev) => prev.map((r) => r.id === id ? { ...r, saved: !r.saved } : r));
  };

  const handleDoubleTap = (id: number) => {
    const reel = reels.find((r) => r.id === id);
    if (reel && !reel.liked) toggleLike(id);
    else setLikeAnim(id);
    setTimeout(() => setLikeAnim(null), 600);
  };

  return (
    <div className="fixed inset-0 bg-background z-50">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-4 pt-4 pb-8 bg-gradient-to-b from-background/80 to-transparent">
        <button onClick={() => navigate(-1)} className="w-9 h-9 rounded-full glass flex items-center justify-center">
          <ChevronLeft size={20} />
        </button>
        <h2 className="font-display font-bold aurora-gradient-text">Reels</h2>
        <button onClick={() => setMuted(!muted)} className="w-9 h-9 rounded-full glass flex items-center justify-center">
          {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
      </div>

      {/* Reel feed */}
      <div ref={containerRef} onScroll={handleScroll} className="h-full overflow-y-scroll snap-y snap-mandatory scrollbar-hide">
        {reels.map((reel) => (
          <div key={reel.id} className="h-full w-full snap-start relative" onDoubleClick={() => handleDoubleTap(reel.id)}>
            {/* Background image */}
            <img src={reel.poster} alt="" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/30" />

            {/* Double tap like animation */}
            <AnimatePresence>
              {likeAnim === reel.id && (
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 1.5, opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0 flex items-center justify-center pointer-events-none z-10"
                >
                  <Heart size={80} className="text-red-500 fill-red-500 drop-shadow-lg" />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Right action bar */}
            <div className="absolute right-3 bottom-24 flex flex-col items-center gap-5 z-10">
              <div className="flex flex-col items-center gap-1">
                <img src={reel.user.avatar} alt="" className="w-10 h-10 rounded-full border-2 border-primary" />
              </div>
              <button onClick={() => toggleLike(reel.id)} className="flex flex-col items-center gap-0.5">
                <Heart size={26} className={`${reel.liked ? "text-red-500 fill-red-500" : "text-white"} drop-shadow`} />
                <span className="text-[10px] text-white font-semibold drop-shadow">{formatCount(reel.likes)}</span>
              </button>
              <button className="flex flex-col items-center gap-0.5">
                <MessageCircle size={26} className="text-white drop-shadow" />
                <span className="text-[10px] text-white font-semibold drop-shadow">{formatCount(reel.comments)}</span>
              </button>
              <button className="flex flex-col items-center gap-0.5">
                <Share2 size={26} className="text-white drop-shadow" />
                <span className="text-[10px] text-white font-semibold drop-shadow">{formatCount(reel.shares)}</span>
              </button>
              <button onClick={() => toggleSave(reel.id)}>
                <Bookmark size={26} className={`${reel.saved ? "text-primary fill-primary" : "text-white"} drop-shadow`} />
              </button>
              <button>
                <MoreHorizontal size={26} className="text-white drop-shadow" />
              </button>
            </div>

            {/* Bottom info */}
            <div className="absolute bottom-6 left-4 right-16 z-10">
              <div className="flex items-center gap-2 mb-2">
                <span className="font-semibold text-sm text-white drop-shadow">@{reel.user.handle}</span>
                {reel.user.verified && <BadgeCheck size={14} className="text-primary fill-primary/20 drop-shadow" />}
                <button className="ml-2 px-3 py-1 rounded-lg glass text-[10px] font-semibold">Seguir</button>
              </div>
              <p className="text-xs text-white/90 drop-shadow leading-relaxed mb-2">{reel.description}</p>
              <div className="flex items-center gap-2">
                <Music2 size={12} className="text-white/80" />
                <div className="overflow-hidden">
                  <motion.p
                    animate={{ x: [0, -200] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    className="text-[10px] text-white/70 whitespace-nowrap"
                  >
                    {reel.music} &nbsp;&nbsp;&nbsp; {reel.music}
                  </motion.p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`.scrollbar-hide::-webkit-scrollbar{display:none}.scrollbar-hide{-ms-overflow-style:none;scrollbar-width:none}`}</style>
    </div>
  );
};

export default Reels;
