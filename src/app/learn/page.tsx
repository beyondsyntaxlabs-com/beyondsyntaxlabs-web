import type { Metadata } from "next";
import { ComingSoon } from "@/components/common/ComingSoon";
export const metadata: Metadata = { title: "Learn" };
export default function LearnPage() { return <ComingSoon title="Learning paths, without the shortcuts." description="Structured paths for understanding the principles behind the code. The first learning experiences are on their way." />; }
