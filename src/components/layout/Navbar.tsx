import Image from "next/image";
import Link from "next/link";
import { Menu } from "lucide-react";
import { Container } from "@/components/common/Container";
import { siteConfig } from "@/config/site";

export function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/8 bg-zinc-950/80 backdrop-blur-xl">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="group flex items-center gap-2.5 font-medium tracking-[-0.03em] text-white" aria-label="Beyond Syntax Labs home">
          <span className="relative grid size-9 place-items-center overflow-hidden rounded-lg border border-white/10 bg-black">
            <Image src="/brand/beyond-syntax-labs-logo.png" alt="" width={36} height={36} className="size-full object-contain" />
          </span>
          <span className="whitespace-nowrap"><span className="text-white">Beyond </span><span className="bg-gradient-to-r from-teal-300 via-cyan-400 to-indigo-400 bg-clip-text text-transparent">Syntax</span><span className="text-white"> Labs</span></span>
        </Link>
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {siteConfig.navigation.map((item) => <Link key={item.href} href={item.href} className="text-sm text-zinc-400 transition-colors hover:text-white">{item.label}</Link>)}
          <Link href="/contact" className="rounded-lg border border-white/12 bg-white px-3.5 py-2 text-sm font-medium text-zinc-950 transition-colors hover:bg-violet-200">Contact</Link>
        </nav>
        <details className="relative md:hidden">
          <summary className="flex size-9 cursor-pointer list-none items-center justify-center rounded-lg border border-white/10 text-zinc-300 [&::-webkit-details-marker]:hidden"><Menu size={18} /><span className="sr-only">Open menu</span></summary>
          <nav className="absolute right-0 top-12 flex w-48 flex-col rounded-xl border border-white/10 bg-zinc-900 p-2 shadow-2xl" aria-label="Mobile navigation">
            {[...siteConfig.navigation, { href: "/contact", label: "Contact" }].map((item) => <Link key={item.href} href={item.href} className="rounded-lg px-3 py-2.5 text-sm text-zinc-300 hover:bg-white/7 hover:text-white">{item.label}</Link>)}
          </nav>
        </details>
      </Container>
    </header>
  );
}
