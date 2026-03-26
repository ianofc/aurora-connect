import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, MessageCircle, Share2, Bookmark, MoreHorizontal, BadgeCheck } from "lucide-react";
import CommentsModal from "./CommentsModal";

export interface PostData {
  id: number;
  user: { name: string; avatar: string; verified: boolean; handle: string };
  content: string;
  media?: string;
  mediaType?: "image" | "video";
  likes: number;
  comments: number;
  shares: number;
  time: string;
  liked?: boolean;
  saved?: boolean;
}

const PostCard = ({ post: initialPost }: { post: PostData }) => {
  const [post, setPost] = useState(initialPost);
  const [showComments, setShowComments] = useState(false);
  const [likeAnim, setLikeAnim] = useState(false);

  const toggleLike = () => {
    setLikeAnim(true);
    setPost((p) => ({ ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }));
    setTimeout(() => setLikeAnim(false), 400);
  };

  const toggleSave = () => setPost((p) => ({ ...p, saved: !p.saved }));

  const formatCount = (n: number) => (n >= 1000 ? (n / 1000).toFixed(1) + "K" : n.toString());

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="post-card mb-4"
      >
        <div className="flex items-center gap-3 mb-3">
          <img src={post.user.avatar} alt="" className="w-10 h-10 rounded-full object-cover" />
          <div className="flex-1">
            <div className="flex items-center gap-1">
              <span className="font-semibold text-sm">{post.user.name}</span>
              {post.user.verified && <BadgeCheck size={14} className="text-primary fill-primary/20" />}
            </div>
            <span className="text-xs text-muted-foreground">@{post.user.handle} · {post.time}</span>
          </div>
          <button className="nav-icon !p-1.5"><MoreHorizontal size={16} /></button>
        </div>

        {post.content && <p className="text-sm mb-3 leading-relaxed">{post.content}</p>}

        {post.media && (
          <div className="rounded-xl overflow-hidden mb-3 -mx-1">
            <img src={post.media} alt="" className="w-full object-cover max-h-96" />
          </div>
        )}

        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-4">
            <motion.button onClick={toggleLike} className={`flex items-center gap-1.5 text-xs transition-colors ${post.liked ? "text-red-500" : "text-muted-foreground hover:text-red-500"}`}>
              <Heart size={18} className={`${post.liked ? "fill-current" : ""} ${likeAnim ? "like-animation" : ""}`} />
              <span>{formatCount(post.likes)}</span>
            </motion.button>

            <button onClick={() => setShowComments(true)} className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors">
              <MessageCircle size={18} />
              <span>{formatCount(post.comments)}</span>
            </button>

            <button className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-accent transition-colors">
              <Share2 size={18} />
              <span>{formatCount(post.shares)}</span>
            </button>
          </div>

          <motion.button
            whileTap={{ scale: 0.8 }}
            onClick={toggleSave}
            className={`transition-colors ${post.saved ? "text-primary" : "text-muted-foreground hover:text-primary"}`}
          >
            <Bookmark size={18} className={post.saved ? "fill-current" : ""} />
          </motion.button>
        </div>
      </motion.div>

      {showComments && <CommentsModal postId={post.id} onClose={() => setShowComments(false)} />}
    </>
  );
};

export default PostCard;
