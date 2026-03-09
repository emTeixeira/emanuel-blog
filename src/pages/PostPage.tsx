import { useParams, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { posts } from "@/data/posts";
import { supabase } from "@/integrations/supabase/client";
import CommentSection from "@/components/CommentSection";

const PostPage = () => {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);
  const [views, setViews] = useState<number | null>(null);

  useEffect(() => {
    if (!post) return;

    const sessionKey = `viewed-${post.id}`;
    const alreadyViewed = sessionStorage.getItem(sessionKey);

    const trackView = async () => {
      if (!alreadyViewed) {
        sessionStorage.setItem(sessionKey, "1");
        const { data } = await supabase.rpc("increment_views", { p_post_id: post.id });
        if (typeof data === "number") setViews(data);
      } else {
        const { data } = await supabase
          .from("post_views")
          .select("views")
          .eq("post_id", post.id)
          .maybeSingle();
        setViews(data?.views ?? 0);
      }
    };

    trackView();
  }, [post]);

  if (!post) return <Navigate to="/" replace />;

  const formattedDate = new Date(post.date).toLocaleDateString("pt-PT", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <article className="mx-auto max-w-reading px-6 py-12 md:py-16 animate-fade-in">
      <h1 className="font-display text-3xl md:text-4xl font-bold leading-tight mb-3">
        {post.title}
      </h1>

      <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground mb-10">
        <span>{formattedDate}</span>
        <span>·</span>
        <span>{post.readingTime} min de leitura</span>
        <span>·</span>
        <span className="text-accent">{post.category}</span>
        {views !== null && (
          <>
            <span>·</span>
            <span>{views} visualizações</span>
          </>
        )}
      </div>

      <div className={post.isPoetry ? "prose-poem" : "space-y-6"}>
        {post.content.split("\n\n").map((paragraph, i) => (
          <p key={i} className="leading-relaxed">
            {paragraph.split("\n").map((line, j) => (
              <span key={j}>
                {line}
                {j < paragraph.split("\n").length - 1 && <br />}
              </span>
            ))}
          </p>
        ))}
      </div>

      <CommentSection postId={post.id} />
    </article>
  );
};

export default PostPage;
