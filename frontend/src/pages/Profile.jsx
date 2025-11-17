import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Edit } from "lucide-react";
import { getUser, getUserPosts, followUser, unfollowUser } from "@/api/apiClient";
import { Avatar } from "@/components/Avatar";
import { Button } from "@/components/Button";
import { PostCard } from "@/components/PostCard";
import { useAuth } from "@/context/AuthContext";

export default function Profile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  // For demo, show current user's profile
  const isOwnProfile = !id || id === user?.id;
  const profileUser = isOwnProfile ? user : null;

  if (!profileUser) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-muted-foreground">User not found</p>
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

  const userPosts = getUserPosts(profileUser.id);

  return (
    <div className="min-h-screen relative">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-background" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          {/* Profile header */}
          <div className="glass rounded-3xl p-8 shadow-premium">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              <Avatar
                src={profileUser.avatar}
                alt={profileUser.username}
                size="xl"
              />

              <div className="flex-1 text-center md:text-left space-y-3">
                <h1 className="text-4xl font-bold">{profileUser.username}</h1>
                <p className="text-muted-foreground text-lg">
                  {profileUser.bio ||
                    "A thinker exploring the depths of consciousness"}
                </p>

                <div className="flex items-center justify-center md:justify-start gap-6 text-sm">
                  <div>
                    <span className="font-bold text-foreground">
                      {userPosts.length}
                    </span>
                    <span className="text-muted-foreground ml-1">Posts</span>
                  </div>
                  <div>
                    <span className="font-bold text-foreground">247</span>
                    <span className="text-muted-foreground ml-1">
                      Followers
                    </span>
                  </div>
                </div>
              </div>

              {isOwnProfile && (
                <Button
                  onClick={() => navigate("/profile/edit")}
                  variant="outline"
                  className="flex items-center gap-2"
                >
                  <Edit className="w-4 h-4" />
                  Edit Profile
                </Button>
              )}
            </div>
          </div>

          {/* Posts */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Thoughts</h2>

            {userPosts.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-6">
                {userPosts.map((post, index) => (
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
              <div className="glass rounded-3xl p-12 text-center">
                <p className="text-muted-foreground text-lg mb-4">
                  No thoughts shared yet
                </p>
                {isOwnProfile && (
                  <Button onClick={() => navigate("/create")} variant="primary">
                    Share Your First Thought
                  </Button>
                )}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
