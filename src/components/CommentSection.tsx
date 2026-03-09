import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";

interface DbComment {
  id: string;
  post_id: string;
  name: string;
  comment_text: string;
  likes: number;
  created_at: string;
}

const CommentSection = ({ postId }: { postId: string }) => {
  const [comments, setComments] = useState<DbComment[]>([]);
  const [likedIds, setLikedIds] = useState<Set<string>>(() => {
    const stored = localStorage.getItem(`liked-${postId}`);
    return stored ? new Set(JSON.parse(stored)) : new Set();
  });
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchComments = async () => {
      const { data } = await supabase
        .from("comments")
        .select("*")
        .eq("post_id", postId)
        .order("created_at", { ascending: false });
      setComments(data || []);
      setLoading(false);
    };
    fetchComments();
  }, [postId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) return;

    const { data, error } = await supabase
      .from("comments")
      .insert({ post_id: postId, name: name.trim(), comment_text: text.trim() })
      .select()
      .single();

    if (!error && data) {
      setComments((prev) => [data, ...prev]);
      setName("");
      setText("");
    }
  };

  const handleLike = async (commentId: string) => {
    if (likedIds.has(commentId)) return;
    const newLiked = new Set(likedIds).add(commentId);
    setLikedIds(newLiked);
    localStorage.setItem(`liked-${postId}`, JSON.stringify([...newLiked]));

    setComments((prev) =>
      prev.map((c) => (c.id === commentId ? { ...c, likes: c.likes + 1 } : c))
    );

    await supabase
      .from("comments")
      .update({ likes: comments.find((c) => c.id === commentId)!.likes + 1 })
      .eq("id", commentId);
  };

  return (
    <section className="mt-16 pt-8 border-t border-border/60">
      <h3 className="font-display text-xl font-semibold mb-6">Comentários</h3>

      <form onSubmit={handleSubmit} className="bg-comment rounded-lg p-6 mb-8">
        <input
          type="text"
          placeholder="O seu nome"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full bg-background border border-border rounded-md px-4 py-2.5 text-sm mb-3 focus:outline-none focus:ring-2 focus:ring-primary/30"
        />
        <textarea
          placeholder="Partilhe os seus pensamentos..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={4}
          className="w-full bg-background border border-border rounded-md px-4 py-2.5 text-sm mb-3 resize-none focus:outline-none focus:ring-2 focus:ring-primary/30"
        />
        <Button type="submit" size="sm">
          Publicar comentário
        </Button>
      </form>

      {loading && (
        <p className="text-muted-foreground text-sm italic">A carregar comentários...</p>
      )}

      {!loading && comments.length === 0 && (
        <p className="text-muted-foreground text-sm italic">
          Ainda sem comentários. Seja o primeiro a partilhar os seus pensamentos.
        </p>
      )}

      <div className="space-y-6">
        {comments.map((c) => (
          <div key={c.id} className="animate-fade-in flex gap-4">
            <div className="w-9 h-9 rounded-full bg-secondary flex-shrink-0 flex items-center justify-center">
              <span className="text-sm font-medium text-foreground/70">
                {c.name.charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-medium text-sm">{c.name}</span>
                <span className="text-muted-foreground text-xs">
                  {new Date(c.created_at).toLocaleDateString("pt-PT")}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground mb-2">{c.comment_text}</p>
              <button
                onClick={() => handleLike(c.id)}
                className={`flex items-center gap-1.5 text-xs transition-colors ${
                  likedIds.has(c.id)
                    ? "text-primary"
                    : "text-muted-foreground hover:text-primary"
                }`}
              >
                <Heart size={14} fill={likedIds.has(c.id) ? "currentColor" : "none"} />
                {c.likes > 0 && <span>{c.likes}</span>}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CommentSection;
