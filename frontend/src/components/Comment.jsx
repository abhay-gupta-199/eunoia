import { Heart } from "lucide-react";
import { Avatar } from "./Avatar";
import { motion } from "framer-motion";

export const Comment = ({ comment }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-3"
    >
      <div className="flex gap-3">
        <Avatar src={comment.authorAvatar} alt={comment.authorName} size="sm" />
        <div className="flex-1 glass rounded-2xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="font-medium text-foreground">
              {comment.authorName}
            </span>
            <span className="text-xs text-muted-foreground">
              {new Date(comment.createdAt).toLocaleDateString()}
            </span>
          </div>
          <p className="text-muted-foreground mb-2">{comment.content}</p>
          <div className="flex items-center gap-4 text-sm">
            <button className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-smooth">
              <Heart className="w-4 h-4" />
              <span>{comment.likes}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Replies */}
      {comment.replies && comment.replies.length > 0 && (
        <div className="ml-12 space-y-3">
          {comment.replies.map((reply) => (
            <div key={reply.id} className="flex gap-3">
              <Avatar
                src={reply.authorAvatar}
                alt={reply.authorName}
                size="sm"
              />
              <div className="flex-1 glass rounded-2xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-foreground">
                    {reply.authorName}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {new Date(reply.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-muted-foreground mb-2">{reply.content}</p>
                <div className="flex items-center gap-4 text-sm">
                  <button className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-smooth">
                    <Heart className="w-4 h-4" />
                    <span>{reply.likes}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
};
