import type { Metadata } from "next";
import { ComingSoon } from "@/components/common/ComingSoon";
export const metadata: Metadata = { title: "Articles" };
export default function ArticlesPage() { return <ComingSoon title="Ideas worth understanding." description="Engineering essays that go beyond the surface of frameworks, tools, and trends are coming soon." />; }
