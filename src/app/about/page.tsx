import type { Metadata } from "next";
import { ComingSoon } from "@/components/common/ComingSoon";
export const metadata: Metadata = { title: "About" };
export default function AboutPage() { return <ComingSoon title="The why behind Beyond Syntax." description="We&apos;re building an education platform for developers who want to understand how software really works." />; }
