import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/common/Container";
import { SolutionLab } from "@/components/labs/SolutionLab";
const topics = ["html", "javascript", "dom", "react"] as const;
type Topic = (typeof topics)[number];
export function generateStaticParams() { return topics.map((topic) => ({ topic })); }
export const metadata: Metadata = { title: "Live solution demo" };
export default async function SolutionPage({ params }: { params: Promise<{ topic: string }> }) { const { topic } = await params; if (!topics.includes(topic as Topic)) notFound(); return <Container className="py-16 sm:py-24"><SolutionLab topic={topic as Topic} /></Container>; }
