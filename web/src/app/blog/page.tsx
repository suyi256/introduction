import { getAllPosts } from "@/lib/blog";
import { BlogListWithSearch } from "@/components/BlogListWithSearch";

export default async function BlogPage() {
  const posts = await getAllPosts();

  return (
    <main className="mx-auto w-full max-w-4xl px-5 pb-20 pt-10 md:px-8">
      <h1 className="bg-gradient-to-r from-fuchsia-400 to-cyan-300 bg-clip-text text-3xl font-semibold text-transparent">
        博客
      </h1>
      <p className="mt-4 text-zinc-300">记录学习经验与实践总结，支持 MDX 文章渲染。</p>
      <BlogListWithSearch posts={posts} />
    </main>
  );
}
