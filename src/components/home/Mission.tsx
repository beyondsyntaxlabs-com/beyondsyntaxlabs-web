import { Container } from "@/components/common/Container";

export function Mission() {
  return <Container className="py-24 sm:py-32"><section className="grid gap-8 border-l border-violet-400/40 pl-6 sm:grid-cols-[0.75fr_2fr] sm:gap-16 sm:pl-10"><p className="font-mono text-xs font-medium tracking-[0.16em] text-violet-300 uppercase">Our mission</p><p className="max-w-4xl text-3xl leading-[1.16] tracking-[-0.045em] text-zinc-200 sm:text-5xl">We teach the engineering behind modern software, so you can reason from first principles instead of memorizing syntax.</p></section></Container>;
}
