import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { Container } from "@/components/common/Container";

export function ComingSoon({ title, description }: { title: string; description: string }) {
  return (
    <Container className="flex min-h-[68vh] items-center py-20">
      <section className="max-w-2xl">
        <div className="mb-8 flex size-12 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-400/10 text-violet-300"><Sparkles size={20} /></div>
        <p className="font-mono text-xs font-medium tracking-[0.16em] text-violet-300 uppercase">In the works</p>
        <h1 className="mt-5 text-5xl font-medium tracking-[-0.055em] text-white sm:text-6xl">{title}</h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-400">{description}</p>
        <Link href="/" className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-white hover:text-violet-300"><ArrowLeft size={16} /> Back home</Link>
      </section>
    </Container>
  );
}
