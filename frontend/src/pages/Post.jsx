import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, Share2, ArrowLeft } from "lucide-react";
import {
  getPostById,
  getCommentsByPost,
  addComment,
  likePost,
} from "@/api/apiClient";
import { Avatar } from "@/components/Avatar";
import { Tag } from "@/components/Tag";
import { Button } from "@/components/Button";
import { CommentList } from "@/components/CommentList";
import { TextArea } from "@/components/TextArea";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";

export default function Post() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [commentText, setCommentText] = useState("");
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const p = await getPostById(id);
        const c = await getCommentsByPost(id);

        setPost(p);
        setComments(c || []);
      } catch (err) {
        console.error("LOAD POST ERROR:", err);
        toast.error("Failed to load post");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-muted-foreground">Loading...</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-muted-foreground">Post not found</p>
          <Button
            onClick={() => navigate("/")}
            variant="primary"
            className="mt-4"
          >
            Go Home
          </Button>
        </div>
      </div>
    );
  }

  const handleAddComment = async () => {
    if (!user) {
      toast.error("Please login to comment");
      navigate("/login");
      return;
    }

    if (!commentText.trim()) {
      toast.error("Comment cannot be empty");
      return;
    }

    try {
      await addComment(post.id, commentText);
      toast.success("Comment added!");

      // reload comments
      const updated = await getCommentsByPost(post.id);
      setComments(updated || []);
      setCommentText("");
    } catch (err) {
      toast.error("Failed to add comment");
    }
  };

  return (
    <div className="min-h-screen relative">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-background" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          {/* Back button */}
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-smooth"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back</span>
          </button>

          {/* Post content */}
          <div className="glass rounded-3xl p-8 shadow-premium space-y-6">
            {/* Author */}
            <div className="flex items-center gap-4">
              <Avatar src={post.authorAvatar} alt={post.authorName} size="lg" />
              <div>
                <h3 className="text-xl font-bold">{post.authorName}</h3>
                <p className="text-muted-foreground">{post.createdAt}</p>
              </div>
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              {post.title}
            </h1>

            {/* Content */}
            <div
              className="prose prose-lg max-w-none text-muted-foreground"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <Tag key={tag} label={tag} />
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4 pt-4 border-t border-border">
              <Button
                variant={liked ? "primary" : "outline"}
                onClick={async () => {
                  await likePost(post.id);
                  setLiked(!liked);
                }}
                className="flex items-center gap-2"
              >
                <Heart className={`w-5 h-5 ${liked ? "fill-current" : ""}`} />
                <span>{post.likes + (liked ? 1 : 0)}</span>
              </Button>

              <Button
                variant="outline"
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  toast.success("Link copied to clipboard!");
                }}
                className="flex items-center gap-2"
              >
                <Share2 className="w-5 h-5" />
                <span>Share</span>
              </Button>
            </div>
          </div>

          {/* Comments section */}
          <div className="glass rounded-3xl p-8 shadow-premium space-y-6">
            <h2 className="text-2xl font-bold">Comments ({comments.length})</h2>

            {/* Add comment */}
            {user ? (
              <div className="space-y-4">
                <div className="flex gap-3">
                  <Avatar src={user.avatar} alt={user.username} size="sm" />
                  <div className="flex-1">
                    <TextArea
                      placeholder="Share your thoughts..."
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      rows={3}
                    />
                  </div>
                </div>
                <div className="flex justify-end">
                  <Button onClick={handleAddComment} variant="primary">
                    Post Comment
                  </Button>
                </div>
              </div>
            ) : (
              <div className="text-center py-6 glass rounded-2xl">
                <p className="text-muted-foreground mb-4">
                  Login to join the conversation
                </p>
                <Button onClick={() => navigate("/login")} variant="primary">
                  Login
                </Button>
              </div>
            )}

            <CommentList comments={comments} />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
