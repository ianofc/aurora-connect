import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X } from "lucide-react";

const storiesData = [
  { id: 0, name: "Seu Story", avatar: "https://i.pravatar.cc/100?img=0", isOwn: true, hasStory: false },
  { id: 1, name: "Ana Silva", avatar: "https://i.pravatar.cc/100?img=1", hasStory: true, media: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400" },
  { id: 2, name: "Pedro", avatar: "https://i.pravatar.cc/100?img=2", hasStory: true, media: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400" },
  { id: 3, name: "Maria", avatar: "https://i.pravatar.cc/100?img=3", hasStory: true, media: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=400" },
  { id: 4, name: "Lucas", avatar: "https://i.pravatar.cc/100?img=4", hasStory: true, media: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=400" },
  { id: 5, name: "Julia", avatar: "https://i.pravatar.cc/100?img=5", hasStory: true, media: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=400" },
  { id: 6, name: "Carlos", avatar: "https://i.pravatar.cc/100?img=6", hasStory: true, media: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=400" },
];

const StoriesBar = () => {
  const [viewingStory, setViewingStory] = useState<typeof storiesData[0] | null>(null);
  const [storyIndex, setStoryIndex] = useState(0);

  const storiesWithContent = storiesData.filter((s) => s.hasStory);

  const openStory = (story: typeof storiesData[0]) => {
    if (!story.hasStory) return;
    const idx = storiesWithContent.findIndex((s) => s.id === story.id);
    setStoryIndex(idx >= 0 ? idx : 0);
    setViewingStory(storiesWithContent[idx >= 0 ? idx : 0]);
  };

  const nextStory = () => {
    if (storyIndex < storiesWithContent.length - 1) {
      setStoryIndex(storyIndex + 1);
      setViewingStory(storiesWithContent[storyIndex + 1]);
    } else {
      setViewingStory(null);
    }
  };

  const prevStory = () => {
    if (storyIndex > 0) {
      setStoryIndex(storyIndex - 1);
      setViewingStory(storiesWithContent[storyIndex - 1]);
    }
  };

  return (
    <>
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide mb-6">
        {storiesData.map((story) => (
          <motion.button
            key={story.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => openStory(story)}
            className="flex flex-col items-center gap-1 flex-shrink-0"
          >
            <div className={story.hasStory ? "story-ring" : "p-[2.5px]"}>
              <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-background relative">
                <img src={story.avatar} alt={story.name} className="w-full h-full object-cover" />
                {story.isOwn && (
                  <div className="absolute inset-0 flex items-center justify-center bg-background/40">
                    <Plus size={20} className="text-primary" />
                  </div>
                )}
              </div>
            </div>
            <span className="text-[10px] text-muted-foreground truncate w-16 text-center">{story.name}</span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {viewingStory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-xl flex items-center justify-center"
          >
            <button onClick={() => setViewingStory(null)} className="absolute top-4 right-4 text-foreground z-10">
              <X size={24} />
            </button>

            <div className="relative w-full max-w-sm h-[80vh] rounded-2xl overflow-hidden">
              <div className="absolute top-0 left-0 right-0 z-10 p-3">
                <div className="flex gap-1 mb-2">
                  {storiesWithContent.map((_, i) => (
                    <div key={i} className="flex-1 h-0.5 rounded-full bg-foreground/20 overflow-hidden">
                      {i === storyIndex && <div className="h-full bg-primary-foreground story-progress-bar" />}
                      {i < storyIndex && <div className="h-full bg-primary-foreground w-full" />}
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <img src={viewingStory.avatar} className="w-8 h-8 rounded-full" alt="" />
                  <span className="text-sm font-semibold text-primary-foreground drop-shadow">{viewingStory.name}</span>
                </div>
              </div>

              <img src={viewingStory.media} alt="" className="w-full h-full object-cover" />

              <div className="absolute inset-0 flex">
                <button onClick={prevStory} className="w-1/2 h-full" />
                <button onClick={nextStory} className="w-1/2 h-full" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default StoriesBar;
