import { AdSlot } from "@/components/common/AdSlot";
import { Container } from "@/components/common/Container";
import { DevelopmentStatus } from "@/components/home/DevelopmentStatus";
import { Hero } from "@/components/home/Hero";
import { Mission } from "@/components/home/Mission";
import { ProjectDevelopmentSection } from "@/components/home/ProjectDevelopmentSection";
import { WhoWeAreSection } from "@/components/home/WhoWeAreSection";

export default function Home() {
  return (
    <>
      <Hero />
      <Mission />
      <WhoWeAreSection />
      <ProjectDevelopmentSection />
      <div className="py-10 border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0b101b]">
        <Container>
          <AdSlot
            variant="in-feed"
            badgeText="Sponsor Feature"
            sponsorName="Beyond Retail Cloud Ecosystem"
            title="Production Java 21, Spring Batch & Kafka Architectures"
            description="Hardware-sympathetic systems engineering: eliminate lock contention, avoid carrier thread pinning, and scale to 10M+ records with sub-millisecond latencies."
            ctaText="Explore Data Model"
            href="/beyond-retail"
          />
        </Container>
      </div>
      <DevelopmentStatus />
    </>
  );
}
