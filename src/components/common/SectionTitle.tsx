export function SectionTitle({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <div className="max-w-2xl">
      <p className="mb-4 font-mono text-xs font-medium tracking-[0.16em] text-violet-300 uppercase">{eyebrow}</p>
      <h2 className="text-3xl font-medium tracking-[-0.04em] text-white sm:text-4xl">{title}</h2>
      {description && <p className="mt-4 text-base leading-7 text-zinc-400 sm:text-lg">{description}</p>}
    </div>
  );
}
