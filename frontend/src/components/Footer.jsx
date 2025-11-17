import { Link } from "react-router-dom";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface/50 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-muted-foreground text-sm">
            © {currentYear} Eunoia. All rights reserved.
          </div>

          <div className="flex items-center gap-6">
            <Link
              to="/"
              className="text-muted-foreground hover:text-foreground transition-smooth text-sm"
            >
              Home
            </Link>
            <Link
              to="/about"
              className="text-muted-foreground hover:text-foreground transition-smooth text-sm"
            >
              About
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
