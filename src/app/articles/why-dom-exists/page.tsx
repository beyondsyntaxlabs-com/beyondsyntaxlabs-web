import type { Metadata } from "next";
import { FoundationArticlePage } from "@/components/articles/FoundationArticle";
import { foundationArticles } from "@/content/foundationArticles";
export const metadata: Metadata = { title: "Why the DOM Exists", description: foundationArticles.dom.description };
export default function WhyDomExistsPage() { return <FoundationArticlePage article={foundationArticles.dom} />; }
