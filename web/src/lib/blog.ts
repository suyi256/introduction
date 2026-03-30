import { promises as fs } from "node:fs";
import path from "node:path";
import matter from "gray-matter";

type RawFrontmatter = {
  title?: string;
  date?: string;
  summary?: string;
  tags?: string[];
};

export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  content: string;
};

const blogDirectory = path.join(process.cwd(), "src", "content", "blog");

function toSlug(fileName: string) {
  return fileName.replace(/\.mdx$/, "");
}

function normalizePost(fileName: string, source: string): BlogPost {
  const { data, content } = matter(source);
  const frontmatter = data as RawFrontmatter;

  return {
    slug: toSlug(fileName),
    title: frontmatter.title ?? "未命名文章",
    date: frontmatter.date ?? "1970-01-01",
    summary: frontmatter.summary ?? "",
    tags: Array.isArray(frontmatter.tags) ? frontmatter.tags : [],
    content,
  };
}

export async function getAllPosts() {
  const files = await fs.readdir(blogDirectory);
  const mdxFiles = files.filter((file) => file.endsWith(".mdx"));
  const posts = await Promise.all(
    mdxFiles.map(async (fileName) => {
      const fullPath = path.join(blogDirectory, fileName);
      const source = await fs.readFile(fullPath, "utf-8");
      return normalizePost(fileName, source);
    }),
  );

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getPostBySlug(slug: string) {
  const fullPath = path.join(blogDirectory, `${slug}.mdx`);
  try {
    const source = await fs.readFile(fullPath, "utf-8");
    return normalizePost(`${slug}.mdx`, source);
  } catch {
    return null;
  }
}
