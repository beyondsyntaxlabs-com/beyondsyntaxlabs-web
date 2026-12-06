import type { Metadata } from "next";
import { FoundationArticlePage } from "@/components/articles/FoundationArticle";
import { foundationArticles } from "@/content/foundationArticles";
export const metadata: Metadata = { title: "Why JavaScript Exists", description: foundationArticles.javascript.description };
export default function WhyJavaScriptExistsPage() { return <FoundationArticlePage article={foundationArticles.javascript} />; }
