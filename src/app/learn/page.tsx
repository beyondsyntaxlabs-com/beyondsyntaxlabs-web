import type { Metadata } from "next";
import { AdSlot, Container, SectionTitle } from "@/components/common";
import { CourseDirectory } from "@/components/courses/CourseDirectory";

export const metadata: Metadata = {
  title: "Engineering Courses | Beyond Syntax Labs",
  description:
    "Browse engineering courses by domain: Programming Languages, Frameworks, Web, Architecture, System Design, DevOps, and AI. Keep Learning. Keep Evolving.",
};

export default function LearnPage() {
  return (
    <div className="py-8 sm:py-12">
      <Container className="space-y-8">
        <SectionTitle
          eyebrow="Courses by Domain"
          title="Browse Engineering Categories"
          description="Structured courses organized by real-world engineering tracks — from Java, Spring, and React to Distributed Systems, DevOps, and Agentic AI."
        />

        <CourseDirectory />

        {/* Native Sponsor Banner Slot */}
        <AdSlot
          variant="in-feed"
          badgeText="Sponsor"
          sponsorName="Cloud & AI Infrastructure Partners"
          title="Deploy Production Architectures with Confidence"
          description="Looking to reach senior software engineers, staff architects, and tech leads across our courses? Partner with Beyond Syntax Labs."
          ctaText="Partner with Us"
          href="/contact"
        />
      </Container>
    </div>
  );
}
