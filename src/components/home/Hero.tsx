import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Code2, Play } from "lucide-react";
import { Container } from "@/components/common/Container";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-white/8">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_55%_at_50%_-15%,rgba(139,92,246,0.22),transparent)]" />
      <Container className="py-24 sm:py-32 lg:py-36">
        <p className="mb-7 font-mono text-xs font-medium tracking-[0.16em] text-violet-300 uppercase">Developer education, rethought</p>
        <h1 className="max-w-4xl text-5xl font-medium tracking-[-0.06em] text-white sm:text-7xl lg:text-8xl">Don&apos;t Memorize Code.<br /><span className="text-zinc-500">Understand Why It Exists.</span></h1>
        <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-400 sm:text-xl">Helping developers become better software engineers through real-world projects, articles and videos.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/learn" className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-medium text-zinc-950 transition-colors hover:bg-violet-200">Start Learning <ArrowUpRight size={16} /></Link>
          <a href="https://github.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-white/12 px-4 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-white/25 hover:bg-white/5"><Code2 size={16} /> GitHub</a>
          <a href="https://youtube.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-white/12 px-4 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-white/25 hover:bg-white/5"><Play size={16} /> YouTube</a>
        </div>
        <div className="relative mt-16 overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 shadow-2xl shadow-violet-950/20">
          <Image src="/brand/beyond-syntax-labs-banner.png" alt="Beyond Syntax Labs — Build, Break, Understand" width={1672} height={941} priority className="h-auto w-full" />
        </div>
      </Container>
    </section>
  );
}
