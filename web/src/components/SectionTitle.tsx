type SectionTitleProps = {
  title: string;
  subtitle?: string;
};

export function SectionTitle({ title, subtitle }: SectionTitleProps) {
  return (
    <div className="mb-6">
      <h2 className="bg-gradient-to-r from-fuchsia-400 to-cyan-300 bg-clip-text text-2xl font-semibold text-transparent md:text-3xl">
        {title}
      </h2>
      {subtitle ? <p className="mt-2 text-sm text-zinc-400 md:text-base">{subtitle}</p> : null}
    </div>
  );
}
