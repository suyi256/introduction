import Image from "next/image";
import type { Project } from "@/lib/siteConfig";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-5 backdrop-blur">
      <div className="mb-4 overflow-hidden rounded-xl border border-zinc-800">
        <Image src={project.imageUrl} alt={`${project.name} 截图`} width={1200} height={720} className="h-44 w-full object-cover" />
      </div>
      <h3 className="text-lg font-semibold text-white">{project.name}</h3>
      <p className="mt-2 text-sm leading-6 text-zinc-300">{project.description}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {project.techStack.map((item) => (
          <span key={item} className="rounded-full border border-zinc-700 px-3 py-1 text-xs text-zinc-200">
            {item}
          </span>
        ))}
      </div>
      <div className="mt-5 flex gap-3 text-sm">
        <a
          href={project.repositoryUrl}
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-zinc-700 px-3 py-1.5 text-zinc-100 transition hover:border-fuchsia-400 hover:text-fuchsia-300"
        >
          源码
        </a>
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noreferrer"
          className="rounded-full bg-gradient-to-r from-fuchsia-500 to-cyan-400 px-3 py-1.5 font-medium text-zinc-950 transition hover:opacity-90"
        >
          演示
        </a>
      </div>
    </article>
  );
}
