import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ThemeToggle } from "./ThemeToggle";
import { NavLink } from "./NavLink";
import { useAuth } from "@/context/AuthContext";
import { Avatar } from "./Avatar";
import { LogOut, User, PenSquare, Settings } from "lucide-react";

export const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 glass border-b border-border/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/">
            <motion.h1
              className="text-2xl font-bold text-gradient"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Eunoia
            </motion.h1>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <NavLink to={user ? "/explore" : "/"}>Explore</NavLink>
            {user && <NavLink to="/following">Following</NavLink>}
            <NavLink to="/about">About</NavLink>
          </div>

          <div className="flex items-center gap-4">
            <ThemeToggle />

            {user ? (
              <div className="flex items-center gap-3">
                <Link to="/create">
                  <motion.button
                    className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl gradient-primary text-primary-foreground shadow-premium hover:shadow-premium-lg transition-smooth"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <PenSquare className="w-4 h-4" />
                    <span>Write</span>
                  </motion.button>
                </Link>

                <div className="relative group">
                  <button className="flex items-center gap-2">
                    <Avatar src={user.avatar} alt={user.username} size="sm" />
                  </button>

                  <div className="absolute right-0 top-full mt-2 w-48 glass rounded-2xl p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-smooth shadow-premium">
                    <Link
                      to={`/profile/${user.id}`}
                      className="flex items-center gap-2 px-4 py-2 rounded-xl hover:bg-muted transition-smooth"
                    >
                      <User className="w-4 h-4" />
                      <span>Profile</span>
                    </Link>
                    <Link
                      to="/settings"
                      className="flex items-center gap-2 px-4 py-2 rounded-xl hover:bg-muted transition-smooth"
                    >
                      <Settings className="w-4 h-4" />
                      <span>Settings</span>
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-4 py-2 rounded-xl hover:bg-muted transition-smooth text-destructive"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Logout</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <Link to="/login">
                <motion.button
                  className="px-6 py-2 rounded-xl glass hover:bg-muted transition-smooth"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Login
                </motion.button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </motion.nav>
  );
};
