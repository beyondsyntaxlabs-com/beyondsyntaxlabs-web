import type { Metadata } from "next";
import { ComingSoon } from "@/components/common";

export const metadata: Metadata = {
  title: "On-Demand Video Masterclasses — Coming Soon | Beyond Syntax Labs",
  description:
    "On-demand engineering video masterclasses and live interactive classroom sessions are coming soon. Keep Learning. Keep Evolving.",
};

export default function MasterclassesPage() {
  return (
    <ComingSoon
      eyebrow="Coming Soon"
      title="On-Demand Video Masterclasses"
      description="We are producing high-signal video masterclasses and building live interactive classroom sessions for deep-dive systems engineering. Start with our 16 structured courses in the meantime."
    />
  );
}
