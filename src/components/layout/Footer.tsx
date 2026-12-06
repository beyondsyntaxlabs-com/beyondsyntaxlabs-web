import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Megaphone, Video } from "lucide-react";
import { Container } from "@/components/common/Container";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50/70 pt-10 pb-8 text-xs dark:border-slate-800 dark:bg-[#0e1422]">
      <Container>
        {/* Top Native Partner Strip */}
        <div className="mb-8 rounded-xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-[#111827]">
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-sky-500/10 dark:text-sky-400">
                <Megaphone size={15} />
              </span>
              <div>
                <p className="font-bold text-slate-950 dark:text-white">
                  Partner with Beyond Syntax Labs
                </p>
                <p className="text-[11px] text-slate-600 dark:text-slate-400">
                  Showcase your cloud platform, developer tools, or AI stack across our courses, articles, and video masterclasses.
                </p>
              </div>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-1 rounded-full bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs transition-all hover:bg-indigo-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
            >
              <span>Partner Inquiries</span>
              <ArrowUpRight size={12} />
            </Link>
          </div>
        </div>

        {/* Multi-Column Stripe-style Footer Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 pb-8 border-b border-slate-200 dark:border-slate-800">
          {/* Brand Info */}
          <div className="space-y-3">
            <Link href="/" className="inline-flex items-center gap-2.5 transition-opacity hover:opacity-90">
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
            <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
              Engineering courses, first-principles articles, and on-demand video masterclasses built around real production systems.
            </p>
            <div className="flex items-center gap-1.5 font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 size={12} />
              <span>Interactive Live Classes Coming Soon</span>
            </div>
          </div>

          {/* Courses & Video Masterclasses */}
          <div>
            <h4 className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-950 dark:text-white">
              Courses &amp; Video
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <li>
                <Link href="/learn/modern-java-9-to-21-mastery" className="hover:text-indigo-600 dark:hover:text-sky-400 transition-colors">
                  Modern Java 9 to 21 Course
                </Link>
              </li>
              <li>
                <Link href="/learn/spring-boot-3-java-17-21-microservices-eip-mastery" className="hover:text-indigo-600 dark:hover:text-sky-400 transition-colors">
                  Spring Boot 3 &amp; Camel EIP
                </Link>
              </li>
              <li>
                <Link href="/learn/system-design-distributed-systems-mastery" className="hover:text-indigo-600 dark:hover:text-sky-400 transition-colors">
                  Distributed System Design
                </Link>
              </li>
              <li>
                <Link href="/masterclasses" className="inline-flex items-center gap-1 font-medium text-indigo-600 dark:text-sky-400 hover:underline">
                  <Video size={12} /> Video Masterclasses (Soon)
                </Link>
              </li>
            </ul>
          </div>

          {/* Articles & Labs */}
          <div>
            <h4 className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-950 dark:text-white">
              Articles &amp; Labs
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <li>
                <Link href="/articles" className="hover:text-indigo-600 dark:hover:text-sky-400 transition-colors">
                  Engineering Articles (Soon)
                </Link>
              </li>
              <li>
                <Link href="/labs" className="hover:text-indigo-600 dark:hover:text-sky-400 transition-colors">
                  Interactive Sandbox Labs
                </Link>
              </li>
              <li>
                <Link href="/beyond-retail" className="hover:text-indigo-600 dark:hover:text-sky-400 transition-colors">
                  Beyond Retail Architecture
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-indigo-600 dark:hover:text-sky-400 transition-colors">
                  Engineering Philosophy
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-950 dark:text-white">
              Connect
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <li>
                <Link href="/contact" className="hover:text-indigo-600 dark:hover:text-sky-400 transition-colors">
                  Contact / Sponsorship
                </Link>
              </li>
              <li>
                <a
                  href="https://github.com/beyondsyntaxlabs-com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-indigo-600 dark:hover:text-sky-400 transition-colors"
                >
                  GitHub Organization
                </a>
              </li>
              <li>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-indigo-600 dark:hover:text-sky-400 transition-colors"
                >
                  YouTube Video Series
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-[11px] text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Beyond Syntax Labs. All rights reserved.</p>
          <p className="font-mono text-slate-400 dark:text-slate-500">
            &quot;Keep Learning. Keep Evolving.&quot;
          </p>
        </div>
      </Container>
    </footer>
  );
}
