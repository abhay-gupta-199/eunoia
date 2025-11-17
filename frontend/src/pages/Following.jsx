import { useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { getPosts } from "@/api/apiClient";
import { PostCard } from "@/components/PostCard";
import { Input } from "@/components/Input";
import { Tag } from "@/components/Tag";
import { useAuth } from "@/context/AuthContext";

export default function Following() {
  const { user } = useAuth();
  const [search, setSearch] = useState("");
  const [selectedTag, setSelectedTag] = useState(null);
  const [selectedEmotion, setSelectedEmotion] = useState(null);

  const followingList = user?.following || [];

  const allTags = [
    "philosophy",
    "solitude",
    "love",
    "spirituality",
    "stoicism",
    "time",
  ];
  const allEmotions = [
    "contemplative",
    "serene",
    "peaceful",
    "loving",
    "reflective",
  ];

  // Get all posts and filter by following
  const allPosts = getPosts({
    search,
    tag: selectedTag || undefined,
    emotion: selectedEmotion || undefined,
  });

  const posts = allPosts.filter((post) =>
    followingList.includes(post.authorId)
  );

  return (
    <div className="min-h-screen relative">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-5xl md:text-6xl font-bold">
              Following <span className="text-gradient">Eunoia</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Discover beautiful thoughts from thinkers around the world
            </p>
          </div>

          {/* Search */}
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search thoughts, tags, topics..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-12"
            />
          </div>

          {/* Filters */}
          <div className="space-y-4">
            {/* Tags */}
            <div>
              <p className="text-sm font-medium mb-3 text-muted-foreground">
                Topics
              </p>
              <div className="flex flex-wrap gap-2">
                {allTags.map((tag) => (
                  <Tag
                    key={tag}
                    label={tag}
                    onClick={() =>
                      setSelectedTag(selectedTag === tag ? null : tag)
                    }
                    className={
                      selectedTag === tag
                        ? "bg-primary text-primary-foreground"
                        : ""
                    }
                  />
                ))}
              </div>
            </div>

            {/* Emotions */}
            <div>
              <p className="text-sm font-medium mb-3 text-muted-foreground">
                Emotions
              </p>
              <div className="flex flex-wrap gap-2">
                {allEmotions.map((emotion) => (
                  <Tag
                    key={emotion}
                    label={emotion}
                    onClick={() =>
                      setSelectedEmotion(
                        selectedEmotion === emotion ? null : emotion
                      )
                    }
                    className={
                      selectedEmotion === emotion
                        ? "bg-primary text-primary-foreground"
                        : ""
                    }
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Posts Grid */}
          {posts.length > 0 ? (
            <div className="grid md:grid-cols-2 gap-6 pt-8">
              {posts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <PostCard post={post} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-muted-foreground text-lg">
                You are not following anyone yet.
                <br />
                Explore thoughts and connect with voices you resonate with.
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
