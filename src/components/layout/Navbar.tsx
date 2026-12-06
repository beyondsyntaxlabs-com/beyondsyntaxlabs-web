import Image from "next/image";
import Link from "next/link";
import { ArrowRight, GraduationCap, Menu, PlayCircle, Search } from "lucide-react";
import { Container } from "@/components/common/Container";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { siteConfig } from "@/config/site";

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/90 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-[#0b101b]/90">
      <Container className="flex h-14 items-center justify-between gap-4">
        {/* Brand Mark */}
        <div className="flex items-center gap-7">
          <Link
            href="/"
            className="flex items-center gap-2.5 transition-opacity hover:opacity-90"
            aria-label="Beyond Syntax Labs"
          >
            <span className="relative grid size-7 place-items-center overflow-hidden rounded-lg border border-slate-200 bg-white p-0.5 shadow-xs dark:border-slate-700 dark:bg-slate-900">
              <Image
                src="/brand/beyond-syntax-labs-logo.png"
                alt=""
                width={24}
                height={24}
                className="size-full object-contain"
              />
            </span>
            <span className="text-sm font-bold tracking-tight text-slate-950 dark:text-white">
              BeyondSyntax{" "}
              <span className="font-semibold text-indigo-600 dark:text-sky-400">Labs</span>
            </span>
          </Link>

          {/* Primary Navigation (Stripe Docs clarity) */}
          <nav className="hidden items-center gap-5 lg:flex" aria-label="Primary navigation">
            {siteConfig.navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-xs font-medium text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-300 dark:hover:text-sky-400"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Right Utility & CTA Cluster */}
        <div className="flex items-center gap-2.5">
          {/* Quick Search Link to Courses */}
          <Link
            href="/learn"
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-500 transition-colors hover:border-sky-400 hover:text-slate-900 dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-400 dark:hover:border-sky-500/60 dark:hover:text-white"
          >
            <Search size={12} />
            <span>Search 16 courses...</span>
            <kbd className="hidden md:inline rounded border border-slate-200 bg-white px-1.5 font-mono text-[10px] text-slate-400 dark:border-slate-700 dark:bg-slate-800">
              /
            </kbd>
          </Link>

          {/* Primary CTA Pill (React.dev style) */}
          <Link
            href="/learn"
            className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs transition-all hover:bg-indigo-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
          >
            <GraduationCap size={13} />
            <span>Explore Courses</span>
            <ArrowRight size={11} className="opacity-80" />
          </Link>

          <ThemeToggle />

          {/* Mobile Navigation Dropdown */}
          <details className="relative lg:hidden">
            <summary className="flex size-8 cursor-pointer list-none items-center justify-center rounded-lg border border-slate-200 text-slate-700 shadow-xs dark:border-slate-700 dark:text-slate-300 [&::-webkit-details-marker]:hidden">
              <Menu size={16} />
              <span className="sr-only">Open menu</span>
            </summary>
            <nav
              className="absolute right-0 top-10 flex w-56 flex-col gap-1 rounded-xl border border-slate-200 bg-white p-2 shadow-xl dark:border-slate-800 dark:bg-[#0f1624]"
              aria-label="Mobile navigation"
            >
              {siteConfig.navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-lg px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 hover:text-indigo-600 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-sky-400"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/masterclasses"
                className="mt-1 flex items-center gap-1.5 rounded-lg bg-sky-50 px-3 py-2 text-xs font-semibold text-sky-700 dark:bg-sky-500/10 dark:text-sky-300"
              >
                <PlayCircle size={13} />
                <span>Video Masterclasses</span>
              </Link>
            </nav>
          </details>
        </div>
      </Container>
    </header>
  );
}
