import { Link, useLocation } from "react-router-dom";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";

const navItems = [
  { label: "Início", path: "/" },
  { label: "Textos", path: "/textos" },
  { label: "Poemas", path: "/poemas" },
  { label: "Sobre", path: "/sobre" },
];

const BlogHeader = () => {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="border-b border-border/60 py-6">
      <div className="mx-auto max-w-reading px-6">
        <div className="flex items-center justify-between mb-4">
          <div className="w-10" />
          <Link to="/" className="block text-center">
            <h1 className="font-display text-2xl font-semibold tracking-tight text-foreground">
              Palavras por Emanuel
            </h1>
          </Link>
          <button
            onClick={toggleTheme}
            className="w-10 h-10 flex items-center justify-center rounded-full text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Alternar tema"
          >
            {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
          </button>
        </div>
        <nav className="flex justify-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`text-sm tracking-wide transition-colors hover:text-primary ${
                location.pathname === item.path
                  ? "text-primary font-medium"
                  : "text-muted-foreground"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default BlogHeader;
