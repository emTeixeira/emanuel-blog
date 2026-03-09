import { Link } from "react-router-dom";
import type { Post } from "@/data/posts";

const PostCard = ({ post }: { post: Post }) => {
  const formattedDate = new Date(post.date).toLocaleDateString("pt-PT", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <article className="group py-8 border-b border-border/40 last:border-0 animate-fade-in">
      <Link to={`/texto/${post.slug}`}>
        <h3 className="font-display text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
          {post.title}
        </h3>
      </Link>
      <div className="flex flex-wrap items-center gap-2 mb-3 text-xs text-muted-foreground">
        <span>{formattedDate}</span>
        <span>·</span>
        <span>{post.readingTime} min de leitura</span>
        <span>·</span>
        <span className="text-accent">{post.category}</span>
      </div>
      <p className="text-muted-foreground leading-relaxed mb-3">{post.excerpt}</p>
      <Link
        to={`/texto/${post.slug}`}
        className="text-accent text-sm font-medium hover:underline underline-offset-4"
      >
        Ler texto →
      </Link>
    </article>
  );
};

export default PostCard;
