import type { Metadata } from "next";
import { ArrowUpRight, Building, Code2, Megaphone } from "lucide-react";
import { AdSlot } from "@/components/common/AdSlot";
import { Container } from "@/components/common/Container";
import { ProjectInquiryForm } from "@/components/common/ProjectInquiryForm";
import { SectionTitle } from "@/components/common/SectionTitle";

export const metadata: Metadata = {
  title: "Contact & Project Development | Beyond Syntax Labs",
  description:
    "Reach out to Beyond Syntax Labs for custom software & project development, architecture consulting, enterprise training, or sponsorships.",
};

export default function ContactPage() {
  return (
    <div className="py-10 sm:py-14">
      <Container className="space-y-10">
        <SectionTitle
          eyebrow="Contact &amp; Project Development"
          title="Build your next production system with us."
          description="Reach out for end-to-end software development, architecture reviews, enterprise team training, or brand sponsorships."
        />

        {/* Project Development Inquiry + Direct Channels */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left: Interactive Project Inquiry Form (7 cols) */}
          <div id="project-inquiry" className="lg:col-span-7">
            <ProjectInquiryForm />
          </div>

          {/* Right: Direct Inquiry Cards (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#111827]">
              <div className="flex items-center gap-2.5">
                <span className="flex size-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-sky-500/10 dark:text-sky-400">
                  <Code2 size={15} />
                </span>
                <h3 className="text-sm font-bold text-slate-950 dark:text-white">
                  Project Development
                </h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Custom Java/Spring microservices, React/Next.js apps, AI agents, and cloud architecture delivery.
              </p>
              <a
                href="mailto:beyondsyntaxlabs@gmail.com?subject=Project%20Development%20Inquiry"
                className="mt-3 inline-flex items-center gap-1 font-mono text-xs font-semibold text-indigo-600 hover:underline dark:text-sky-400"
              >
                <span>beyondsyntaxlabs@gmail.com</span>
                <ArrowUpRight size={12} />
              </a>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#111827]">
              <div className="flex items-center gap-2.5">
                <span className="flex size-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-sky-500/10 dark:text-sky-400">
                  <Building size={15} />
                </span>
                <h3 className="text-sm font-bold text-slate-950 dark:text-white">
                  Enterprise Team Training
                </h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Upskill your engineering org with our 16 courses, custom workshops, and architecture reviews.
              </p>
              <a
                href="mailto:beyondsyntaxlabs@gmail.com?subject=Enterprise%20Training%20Inquiry"
                className="mt-3 inline-flex items-center gap-1 font-mono text-xs font-semibold text-indigo-600 hover:underline dark:text-sky-400"
              >
                <span>enterprise@beyondsyntaxlabs.com</span>
                <ArrowUpRight size={12} />
              </a>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#111827]">
              <div className="flex items-center gap-2.5">
                <span className="flex size-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-sky-500/10 dark:text-sky-400">
                  <Megaphone size={15} />
                </span>
                <h3 className="text-sm font-bold text-slate-950 dark:text-white">
                  Sponsorship &amp; Ads
                </h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Promote your cloud services, developer tools, or AI APIs to senior engineers and architects.
              </p>
              <a
                href="mailto:beyondsyntaxlabs@gmail.com?subject=Sponsorship%20Inquiry"
                className="mt-3 inline-flex items-center gap-1 font-mono text-xs font-semibold text-indigo-600 hover:underline dark:text-sky-400"
              >
                <span>sponsorships@beyondsyntaxlabs.com</span>
                <ArrowUpRight size={12} />
              </a>
            </div>
          </div>
        </div>

        {/* Sponsor Placement Example */}
        <div className="pt-2">
          <AdSlot
            variant="in-feed"
            badgeText="Sponsor Showcase"
            sponsorName="Your Tech Brand Here"
            title="Accelerate Engineering Teams with First-Principles Tools"
            description="High-engagement, developer-first sponsorship slots seamlessly integrated into our courses, articles, and interactive labs."
            ctaText="Book a Slot"
            href="mailto:beyondsyntaxlabs@gmail.com?subject=Book%20Ad%20Slot"
          />
        </div>
      </Container>
    </div>
  );
}
