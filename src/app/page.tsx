import { DevelopmentStatus } from "@/components/home/DevelopmentStatus";
import { Hero } from "@/components/home/Hero";
import { LearningAreas } from "@/components/home/LearningAreas";
import { Mission } from "@/components/home/Mission";

export default function Home() {
  return (
    <>
      <Hero />
      <Mission />
      <LearningAreas />
      <DevelopmentStatus />
    </>
  );
}
