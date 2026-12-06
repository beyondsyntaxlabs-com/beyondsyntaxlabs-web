import type { Metadata } from "next";
import { FoundationArticlePage } from "@/components/articles/FoundationArticle";
import { foundationArticles } from "@/content/foundationArticles";

export const metadata: Metadata = { title: "Why React Exists", description: foundationArticles.react.description };

export default function WhyReactExistsPage() { return <FoundationArticlePage article={foundationArticles.react} />; }
