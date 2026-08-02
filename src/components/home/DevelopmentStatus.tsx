import { Check, CircleDashed } from "lucide-react";
import { Container } from "@/components/common/Container";
import { SectionTitle } from "@/components/common/SectionTitle";

const items = [{ name: "Website", complete: true }, { name: "Learning Paths", complete: false }, { name: "Articles", complete: false }, { name: "Interactive Labs", complete: false }, { name: "YouTube", complete: false }];
export function DevelopmentStatus() {
  return <section className="py-24 sm:py-32"><Container><div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-24"><SectionTitle eyebrow="Building in public" title="One thoughtful step at a time." description="We&apos;re creating the platform we wish we had when we started engineering." /><div className="divide-y divide-white/8 border-y border-white/8">{items.map((item) => <div key={item.name} className="flex items-center justify-between py-5"><span className="text-sm font-medium text-zinc-300">{item.name}</span><span className={`flex items-center gap-2 font-mono text-xs ${item.complete ? "text-emerald-300" : "text-amber-300"}`}>{item.complete ? <Check size={15} /> : <CircleDashed size={15} />}{item.complete ? "Live" : "In progress"}</span></div>)}</div></div></Container></section>;
}
