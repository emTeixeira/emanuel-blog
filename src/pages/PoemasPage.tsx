import { posts } from "@/data/posts";
import PostCard from "@/components/PostCard";

const PoemasPage = () => {
  const poems = posts.filter((p) => p.category === "Poema");

  return (
    <div className="mx-auto max-w-reading px-6 py-12">
      <h1 className="font-display text-3xl font-bold mb-8">Poemas</h1>
      <div>
        {poems.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
};

export default PoemasPage;
