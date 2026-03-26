import { useState, useRef } from "react";
import { Image, Video, Smile, MapPin, X, Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const PostComposer = () => {
  const [text, setText] = useState("");
  const [mediaFiles, setMediaFiles] = useState<{ url: string; type: "image" | "video" }[]>([]);
  const fileRef = useRef<HTMLInputElement>(null);

  const addMedia = (type: "image" | "video") => {
    // Simulate media selection with placeholder images
    const placeholders = [
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=300",
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=300",
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=300",
      "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=300",
    ];
    const url = placeholders[Math.floor(Math.random() * placeholders.length)];
    setMediaFiles((prev) => [...prev, { url, type }]);
  };

  const removeMedia = (index: number) => {
    setMediaFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const canPublish = mediaFiles.length > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="post-card mb-6"
    >
      <div className="flex gap-3">
        <img src="https://i.pravatar.cc/40?img=0" alt="" className="w-10 h-10 rounded-full" />
        <div className="flex-1">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Compartilhe um momento... (foto, vídeo ou carrossel)"
            className="w-full resize-none bg-transparent text-sm focus:outline-none placeholder:text-muted-foreground min-h-[48px]"
            rows={2}
          />

          {/* Media preview */}
          <AnimatePresence>
            {mediaFiles.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="flex gap-2 mt-2 overflow-x-auto pb-1"
              >
                {mediaFiles.map((media, i) => (
                  <motion.div key={i} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="relative flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden group">
                    <img src={media.url} alt="" className="w-full h-full object-cover" />
                    {media.type === "video" && (
                      <div className="absolute inset-0 flex items-center justify-center bg-background/30">
                        <Video size={16} className="text-white" />
                      </div>
                    )}
                    <button onClick={() => removeMedia(i)} className="absolute top-1 right-1 w-5 h-5 rounded-full bg-background/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <X size={10} />
                    </button>
                  </motion.div>
                ))}
                <button onClick={() => addMedia("image")} className="flex-shrink-0 w-20 h-20 rounded-xl border-2 border-dashed border-border/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 transition-colors">
                  <Plus size={20} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {!canPublish && (
            <p className="text-[10px] text-muted-foreground mt-1">Adicione pelo menos uma foto ou vídeo para publicar seu momento</p>
          )}

          <div className="flex items-center justify-between mt-2 pt-2 border-t border-border/30">
            <div className="flex gap-2">
              <button onClick={() => addMedia("image")} className="p-1.5 rounded-lg hover:bg-primary/10 text-primary transition-colors"><Image size={18} /></button>
              <button onClick={() => addMedia("video")} className="p-1.5 rounded-lg hover:bg-primary/10 text-primary transition-colors"><Video size={18} /></button>
              <button className="p-1.5 rounded-lg hover:bg-primary/10 text-primary transition-colors"><Smile size={18} /></button>
              <button className="p-1.5 rounded-lg hover:bg-primary/10 text-primary transition-colors"><MapPin size={18} /></button>
            </div>
            <button
              disabled={!canPublish}
              className="px-5 h-8 rounded-xl aurora-gradient text-primary-foreground text-xs font-semibold disabled:opacity-40 transition-opacity"
            >
              Publicar
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default PostComposer;
