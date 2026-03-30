"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type BlogListItem = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
};

type BlogListWithSearchProps = {
  posts: BlogListItem[];
};

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
}

export function BlogListWithSearch({ posts }: BlogListWithSearchProps) {
  const [keyword, setKeyword] = useState("");

  const filteredPosts = useMemo(() => {
    const normalizedKeyword = keyword.trim().toLowerCase();
    if (!normalizedKeyword) {
      return posts;
    }

    return posts.filter((post) => {
      const searchableText = [post.title, post.summary, post.tags.join(" ")].join(" ").toLowerCase();
      return searchableText.includes(normalizedKeyword);
    });
  }, [keyword, posts]);

  return (
    <section className="mt-8">
      <div className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-4 md:p-5">
        <label htmlFor="blog-search" className="text-sm text-zinc-300">
          搜索文章（标题 / 摘要 / 标签）
        </label>
        <input
          id="blog-search"
          type="search"
          value={keyword}
          onChange={(event) => setKeyword(event.target.value)}
          placeholder="例如：Next.js、留言板、性能优化"
          className="mt-3 w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm text-zinc-100 outline-none transition placeholder:text-zinc-500 focus:border-fuchsia-400"
        />
        <p className="mt-3 text-xs text-zinc-400">
          共 {posts.length} 篇，当前匹配 {filteredPosts.length} 篇
        </p>
      </div>

      <div className="mt-5 space-y-4">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => (
            <article key={post.slug} className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-6">
              <p className="text-sm text-zinc-400">{formatDate(post.date)}</p>
              <h2 className="mt-2 text-xl font-medium text-white">
                <Link href={`/blog/${post.slug}`} className="transition hover:text-fuchsia-300">
                  {post.title}
                </Link>
              </h2>
              <p className="mt-3 text-zinc-300">{post.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-zinc-700 px-3 py-1 text-xs text-zinc-200">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))
        ) : (
          <div className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-6 text-sm text-zinc-400">
            未找到匹配文章，请尝试更换关键词。
          </div>
        )}
      </div>
    </section>
  );
}
