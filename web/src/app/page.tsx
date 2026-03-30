import Link from "next/link";
import { GuestbookSection } from "@/components/GuestbookSection";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionTitle } from "@/components/SectionTitle";
import { VisitorStatsPanel } from "@/components/VisitorStatsPanel";
import { contacts, profile, projects, skills } from "@/lib/siteConfig";

const navItems = [
  { href: "#about", label: "个人介绍" },
  { href: "#skills", label: "技能展示" },
  { href: "#projects", label: "项目展示" },
  { href: "#blog", label: "博客" },
  { href: "#stats", label: "访问统计" },
  { href: "#guestbook", label: "留言板" },
];

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-6xl px-5 pb-20 pt-8 md:px-8 md:pt-10">
      <header className="sticky top-3 z-20 rounded-full border border-zinc-800 bg-zinc-950/80 px-4 py-3 backdrop-blur md:px-6">
        <nav className="flex items-center justify-between">
          <p className="bg-gradient-to-r from-fuchsia-400 to-cyan-300 bg-clip-text text-sm font-semibold text-transparent md:text-base">
            {profile.name}
          </p>
          <div className="hidden items-center gap-4 md:flex">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="text-sm text-zinc-300 transition hover:text-white">
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      </header>

      <section id="about" className="mt-12 scroll-mt-28">
        <SectionTitle title="个人介绍" subtitle="姓名、头像、简介、联系方式" />
        <div className="grid gap-6 rounded-3xl border border-zinc-800 bg-zinc-950/70 p-6 md:grid-cols-[120px_1fr]">
          <div className="h-24 w-24 rounded-full bg-gradient-to-br from-fuchsia-500/40 to-cyan-400/40 md:h-28 md:w-28" />
          <div>
            <h1 className="text-2xl font-bold text-white md:text-3xl">{profile.name}</h1>
            <p className="mt-1 text-zinc-300">{profile.title}</p>
            <p className="mt-4 max-w-3xl leading-7 text-zinc-300">{profile.bio}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              {contacts.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-zinc-700 px-3 py-1.5 text-sm text-zinc-100 transition hover:border-fuchsia-400 hover:text-fuchsia-300"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="mt-16 scroll-mt-28">
        <SectionTitle title="技能展示" subtitle="核心技术栈与能力标签" />
        <div className="flex flex-wrap gap-3">
          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-zinc-700 bg-zinc-950/70 px-4 py-2 text-sm text-zinc-100"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      <section id="projects" className="mt-16 scroll-mt-28">
        <SectionTitle title="项目展示" subtitle="项目截图、描述、源码与演示链接" />
        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </section>

      <section id="blog" className="mt-16 scroll-mt-28">
        <SectionTitle title="博客" subtitle="记录学习经验与实践总结" />
        <div className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-6">
          <p className="text-zinc-200">博客列表与详情页已接入 MDX 渲染，并支持按标题、摘要、标签实时搜索。</p>
          <Link
            href="/blog"
            className="mt-4 inline-flex rounded-full bg-gradient-to-r from-fuchsia-500 to-cyan-400 px-4 py-2 text-sm font-medium text-zinc-950 transition hover:opacity-90"
          >
            查看博客列表
          </Link>
        </div>
      </section>

      <section id="stats" className="mt-16 scroll-mt-28">
        <SectionTitle title="访问统计" subtitle="实时查看站点访问与热门页面" />
        <VisitorStatsPanel />
      </section>

      <section id="guestbook" className="mt-16 scroll-mt-28">
        <SectionTitle title="留言板" subtitle="访客留言与互动回复" />
        <GuestbookSection />
      </section>
    </main>
  );
}
