import { Instagram, Github } from "lucide-react";

const BlogFooter = () => (
  <footer className="border-t border-border/60 py-8 mt-16">
    <div className="mx-auto max-w-reading px-6 flex flex-col items-center gap-4">
      <div className="flex gap-4">
        <a href="https://www.instagram.com/em.teixeira/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-accent transition-colors" aria-label="Instagram">
          <Instagram className="h-5 w-5" />
        </a>
      </div>
      <p className="text-sm text-muted-foreground">
        © {new Date().getFullYear()} Emanuel Teixeira. Todos os direitos reservados.
      </p>
    </div>
  </footer>
);

export default BlogFooter;
