import type { Metadata } from "next";
import { FoundationArticlePage } from "@/components/articles/FoundationArticle";
import { foundationArticles } from "@/content/foundationArticles";
export const metadata: Metadata = { title: "Why HTML Exists", description: foundationArticles.html.description };
export default function WhyHtmlExistsPage() { return <FoundationArticlePage article={foundationArticles.html} />; }
