import { Heart } from "lucide-react";
import { motion } from "framer-motion";
import { Avatar } from "./Avatar";
import { Tag } from "./Tag";
import { useNavigate } from "react-router-dom";

export const PostCard = ({ post }) => {
  const navigate = useNavigate();

  return (
    <motion.div
      onClick={() => navigate(`/post/${post.id}`)}
      className="glass rounded-3xl p-6 shadow-premium hover:shadow-premium-lg transition-smooth cursor-pointer group"
      whileHover={{ scale: 1.01, y: -4 }}
      whileTap={{ scale: 0.99 }}
    >
      {/* Author info */}
      <div className="flex items-center gap-3 mb-4">
        <Avatar src={post.authorAvatar} alt={post.authorName} size="sm" />
        <div>
          <p className="font-medium text-foreground">{post.authorName}</p>
          <p className="text-sm text-muted-foreground">{post.createdAt}</p>
        </div>
      </div>

      {/* Title */}
      <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-smooth">
        {post.title}
      </h3>

      {/* Content preview */}
      <div
        className="text-muted-foreground mb-4 line-clamp-3"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        {post.tags.map((tag) => (
          <Tag key={tag} label={tag} />
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center gap-6 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <Heart className="w-4 h-4" />
          <span>{post.likes}</span>
        </div>
        <div>{post.commentsCount} comments</div>
      </div>
    </motion.div>
  );
};
