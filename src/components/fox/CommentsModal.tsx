import { motion } from "framer-motion";
import { X, Heart, Reply } from "lucide-react";
import { useState } from "react";

interface Comment {
  id: number;
  user: string;
  avatar: string;
  text: string;
  time: string;
  likes: number;
  liked: boolean;
  replies?: Comment[];
}

const commentsData: Comment[] = [
  { id: 1, user: "Ana Silva", avatar: "https://i.pravatar.cc/40?img=1", text: "Incrível! 🔥", time: "2min", likes: 12, liked: false, replies: [
    { id: 11, user: "Pedro Lima", avatar: "https://i.pravatar.cc/40?img=2", text: "Concordo!", time: "1min", likes: 3, liked: false }
  ]},
  { id: 2, user: "Lucas Oliveira", avatar: "https://i.pravatar.cc/40?img=4", text: "Muito bom esse post!", time: "10min", likes: 5, liked: false },
  { id: 3, user: "Maria Santos", avatar: "https://i.pravatar.cc/40?img=3", text: "Amei! ❤️", time: "30min", likes: 8, liked: false },
];

const CommentItem = ({ comment }: { comment: Comment }) => {
  const [liked, setLiked] = useState(comment.liked);
  const [likes, setLikes] = useState(comment.likes);
  const [showReplies, setShowReplies] = useState(false);

  return (
    <div className="py-2">
      <div className="flex gap-2">
        <img src={comment.avatar} alt="" className="w-8 h-8 rounded-full flex-shrink-0" />
        <div className="flex-1">
          <p className="text-xs"><span className="font-semibold">{comment.user}</span> {comment.text}</p>
          <div className="flex items-center gap-3 mt-1">
            <span className="text-[10px] text-muted-foreground">{comment.time}</span>
            <button onClick={() => { setLiked(!liked); setLikes(liked ? likes - 1 : likes + 1); }} className={`text-[10px] flex items-center gap-0.5 ${liked ? "text-red-500" : "text-muted-foreground"}`}>
              <Heart size={10} className={liked ? "fill-current" : ""} /> {likes}
            </button>
            <button className="text-[10px] text-muted-foreground flex items-center gap-0.5">
              <Reply size={10} /> Responder
            </button>
          </div>
          {comment.replies && comment.replies.length > 0 && (
            <>
              <button onClick={() => setShowReplies(!showReplies)} className="text-[10px] text-primary mt-1">
                {showReplies ? "Ocultar" : `Ver ${comment.replies.length} respostas`}
              </button>
              {showReplies && comment.replies.map((r) => <CommentItem key={r.id} comment={r} />)}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

const CommentsModal = ({ postId, onClose }: { postId: number; onClose: () => void }) => {
  const [newComment, setNewComment] = useState("");

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[90] bg-background/60 backdrop-blur-md flex items-end sm:items-center justify-center"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        exit={{ y: 100 }}
        onClick={(e) => e.stopPropagation()}
        className="glass w-full max-w-lg rounded-t-2xl sm:rounded-2xl max-h-[70vh] flex flex-col"
      >
        <div className="flex items-center justify-between p-4 border-b border-border/50">
          <h3 className="font-display font-semibold text-sm">Comentários</h3>
          <button onClick={onClose}><X size={18} /></button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-1">
          {commentsData.map((c) => <CommentItem key={c.id} comment={c} />)}
        </div>
        <div className="p-3 border-t border-border/50 flex gap-2">
          <input
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Adicionar comentário..."
            className="flex-1 h-9 px-3 rounded-xl bg-muted/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
          <button className="px-4 h-9 rounded-xl aurora-gradient text-primary-foreground text-sm font-medium">Enviar</button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default CommentsModal;
