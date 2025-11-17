import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Input } from "@/components/Input";
import { TextArea } from "@/components/TextArea";
import { Button } from "@/components/Button";
import { Avatar } from "@/components/Avatar";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";

export default function EditProfile() {
  const navigate = useNavigate();
  const { user, updateProfile } = useAuth();

  const [username, setUsername] = useState(user?.username || "");
  const [bio, setBio] = useState(user?.bio || "");
  const [avatar, setAvatar] = useState(user?.avatar || "");

  if (!user) {
    navigate("/login");
    return null;
  }

  const handleSave = () => {
    if (!username.trim()) {
      toast.error("Username is required");
      return;
    }

    updateProfile({
      username: username.trim(),
      bio: bio.trim(),
      avatar,
    });

    toast.success("Profile updated!");
    navigate(`/profile/${user.id}`);
  };

  return (
    <div className="min-h-screen relative">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-background" />

      <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-5xl md:text-6xl font-bold">
              Edit <span className="text-gradient">Profile</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Update your information
            </p>
          </div>

          {/* Form */}
          <div className="glass rounded-3xl p-8 shadow-premium space-y-6">
            {/* Avatar preview */}
            <div className="flex flex-col items-center gap-4">
              <Avatar src={avatar} alt={username} size="xl" />
              <p className="text-sm text-muted-foreground">
                Avatar updates automatically based on your username
              </p>
            </div>

            {/* Username */}
            <Input
              label="Username"
              placeholder="Your username"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                setAvatar(
                  `https://api.dicebear.com/7.x/avataaars/svg?seed=${e.target.value}`
                );
              }}
            />

            {/* Bio */}
            <TextArea
              label="Bio"
              placeholder="Tell the world about your philosophy..."
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={4}
            />

            {/* Actions */}
            <div className="flex justify-end gap-4 pt-6 border-t border-border">
              <Button onClick={() => navigate(-1)} variant="secondary">
                Cancel
              </Button>
              <Button onClick={handleSave} variant="primary" size="lg">
                Save Changes
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
