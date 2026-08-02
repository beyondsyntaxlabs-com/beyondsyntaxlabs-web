import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/common/Container";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-white/8 py-10">
      <Container className="flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-center gap-3"><Image src="/brand/beyond-syntax-labs-logo.png" alt="Beyond Syntax Labs logo" width={44} height={44} className="rounded-lg border border-white/10" /><div><p className="font-medium tracking-[-0.03em] text-white">{siteConfig.name}</p><p className="mt-1 text-sm text-zinc-500">{siteConfig.tagline}</p></div></div>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-zinc-500">{siteConfig.navigation.map((item) => <Link key={item.href} href={item.href} className="hover:text-white">{item.label}</Link>)}<Link href="/contact" className="hover:text-white">Contact</Link></div>
        <p className="text-xs text-zinc-600">© {new Date().getFullYear()} Beyond Syntax Labs</p>
      </Container>
    </footer>
  );
}
