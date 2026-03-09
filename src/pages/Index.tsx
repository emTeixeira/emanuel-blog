import { useNavigate } from "react-router-dom";
import { Shuffle } from "lucide-react";
import { posts } from "@/data/posts";
import PostCard from "@/components/PostCard";
import { Button } from "@/components/ui/button";

const Index = () => {
  const navigate = useNavigate();

  const handleRandomPost = () => {
    const randomPost = posts[Math.floor(Math.random() * posts.length)];
    navigate(`/texto/${randomPost.slug}`);
  };

  return (
    <div className="mx-auto max-w-reading px-6">
      {/* Hero */}
      <section className="py-16 md:py-24 text-center">
        <h2 className="font-display text-4xl md:text-5xl font-semibold leading-tight mb-6 text-foreground">
          As Palavras<br />por Emanuel
        </h2>
        <p className="text-muted-foreground text-lg italic max-w-md mx-auto leading-relaxed">
          "Um espaço para pensamentos, reflexões e palavras que procuram eco."
        </p>
      </section>

      {/* Random post button */}
      <div className="flex justify-center mb-12">
        <Button
          variant="outline"
          onClick={handleRandomPost}
          className="gap-2 text-sm"
        >
          <Shuffle size={16} />
          Ler texto aleatório
        </Button>
      </div>

      {/* Featured quote */}
      <div className="border-l-2 border-primary/40 pl-6 py-2 mb-12">
        <p className="font-display italic text-foreground/80">
          "Há palavras que nascem do que não se diz."
        </p>
      </div>

      {/* Recent posts */}
      <section>
        <h3 className="font-display text-lg font-semibold text-muted-foreground uppercase tracking-widest mb-2">
          Últimos textos
        </h3>
        <div>
          {posts.slice(0, 4).map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Index;
