import { Outlet } from "react-router-dom";
import BlogHeader from "@/components/BlogHeader";
import BlogFooter from "@/components/BlogFooter";

const BlogLayout = () => (
  <div className="min-h-screen flex flex-col">
    <BlogHeader />
    <main className="flex-1">
      <Outlet />
    </main>
    <BlogFooter />
  </div>
);

export default BlogLayout;
