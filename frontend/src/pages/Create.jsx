import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Input } from "@/components/Input";
import { TextArea } from "@/components/TextArea";
import { Button } from "@/components/Button";
import { Tag } from "@/components/Tag";
import { useAuth } from "@/context/AuthContext";
import { createPost } from "@/api/apiClient";
import { toast } from "sonner";
import { X } from "lucide-react";

export default function Create() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState("");

  if (!user) {
    navigate("/login");
    return null;
  }

  const handleAddTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()]);
      setTagInput("");
    }
  };

  const handleRemoveTag = (tag) => {
    setTags(tags.filter((t) => t !== tag));
  };

  const handlePublish = async () => {
    if (!title.trim()) {
      toast.error("Title is required");
      return;
    }

    if (!content.trim()) {
      toast.error("Content is required");
      return;
    }

    try {
      const newPost = await createPost({
        title: title.trim(),
        content: `<p>${content.trim()}</p>`,
        tags,
      });

      toast.success("Post published!");
      navigate(`/post/${newPost.id}`);
    } catch (error) {
      toast.error("Failed to publish post");
      console.error(error);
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
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-5xl md:text-6xl font-bold">
              Create Your <span className="text-gradient">Thought</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Share your beautiful thinking with the world
            </p>
          </div>

          {/* Form */}
          <div className="glass rounded-3xl p-8 shadow-premium space-y-6">
            {/* Title */}
            <Input
              label="Title"
              placeholder="Give your thought a poetic title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            {/* Content */}
            <TextArea
              label="Content"
              placeholder="Express your thoughts deeply and beautifully..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={12}
            />

            {/* Tags */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground">
                Tags
              </label>
              <div className="flex gap-2">
                <Input
                  placeholder="Add a tag (press Enter)"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddTag();
                    }
                  }}
                />
                <Button onClick={handleAddTag} variant="secondary">
                  Add
                </Button>
              </div>
              {tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <div key={tag} className="relative group">
                      <Tag label={tag} />
                      <button
                        onClick={() => handleRemoveTag(tag)}
                        className="absolute -top-2 -right-2 w-5 h-5 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-smooth"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-4 pt-6 border-t border-border">
              <Button onClick={() => navigate(-1)} variant="secondary">
                Cancel
              </Button>
              <Button onClick={handlePublish} variant="primary" size="lg">
                Publish Thought
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
