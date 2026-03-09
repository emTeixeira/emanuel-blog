import { useState } from "react";
import { posts, type PostCategory } from "@/data/posts";
import PostCard from "@/components/PostCard";

const categories: (PostCategory | "Todos")[] = ["Todos", "Pensamento", "Poema", "Reflexão", "Fragmento"];

const TextosPage = () => {
  const [active, setActive] = useState<PostCategory | "Todos">("Todos");

  const filtered = active === "Todos" ? posts : posts.filter((p) => p.category === active);

  return (
    <div className="mx-auto max-w-reading px-6 py-12">
      <h1 className="font-display text-3xl font-bold mb-8">Textos</h1>

      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`px-4 py-1.5 rounded-full text-sm transition-colors ${
              active === cat
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/70"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div>
        {filtered.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-muted-foreground italic">Nenhum texto encontrado nesta categoria.</p>
      )}
    </div>
  );
};

export default TextosPage;
