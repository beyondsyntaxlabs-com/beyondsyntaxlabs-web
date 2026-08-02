import { Braces, BrainCircuit, Coffee, Layers3, Network, Server } from "lucide-react";
import { Container } from "@/components/common/Container";
import { SectionTitle } from "@/components/common/SectionTitle";

const areas = [{ name: "JavaScript", description: "The language beneath the browser.", icon: Braces }, { name: "React", description: "Interfaces built from clear mental models.", icon: Layers3 }, { name: "Java", description: "Reliable foundations for large systems.", icon: Coffee }, { name: "Spring Boot", description: "Production-ready backend engineering.", icon: Server }, { name: "AI", description: "Practical intelligence, thoughtfully applied.", icon: BrainCircuit }, { name: "System Design", description: "How software works at scale.", icon: Network }];

export function LearningAreas() {
  return <section className="border-y border-white/8 bg-zinc-950/40 py-24 sm:py-32"><Container><SectionTitle eyebrow="What we explore" title="Build a deeper engineering instinct." description="Learning paths designed around the concepts that make software work — not just the APIs you need to remember." /><div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{areas.map(({ name, description, icon: Icon }) => <article key={name} className="group rounded-xl border border-white/9 bg-white/[0.025] p-6 transition-colors hover:border-violet-300/30 hover:bg-violet-300/[0.04]"><Icon size={21} strokeWidth={1.6} className="text-violet-300" /><h3 className="mt-10 text-lg font-medium tracking-[-0.025em] text-white">{name}</h3><p className="mt-2 text-sm leading-6 text-zinc-500">{description}</p><p className="mt-6 font-mono text-[10px] font-medium tracking-[0.14em] text-zinc-600 uppercase group-hover:text-violet-300">Coming soon</p></article>)}</div></Container></section>;
}
