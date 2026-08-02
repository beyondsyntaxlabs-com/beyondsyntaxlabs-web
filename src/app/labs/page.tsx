import type { Metadata } from "next";
import { ComingSoon } from "@/components/common/ComingSoon";
export const metadata: Metadata = { title: "Labs" };
export default function LabsPage() { return <ComingSoon title="A place to build, break, and learn." description="Interactive experiments for turning abstract engineering concepts into practical intuition are in development." />; }
