import { useState } from "react";
import { Image, Video, Smile, MapPin } from "lucide-react";
import { motion } from "framer-motion";

const PostComposer = () => {
  const [text, setText] = useState("");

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
            placeholder="O que está acontecendo?"
            className="w-full resize-none bg-transparent text-sm focus:outline-none placeholder:text-muted-foreground min-h-[60px]"
            rows={2}
          />
          <div className="flex items-center justify-between mt-2 pt-2 border-t border-border/30">
            <div className="flex gap-2">
              {[Image, Video, Smile, MapPin].map((Icon, i) => (
                <button key={i} className="p-1.5 rounded-lg hover:bg-primary/10 text-primary transition-colors">
                  <Icon size={18} />
                </button>
              ))}
            </div>
            <button
              disabled={!text.trim()}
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
