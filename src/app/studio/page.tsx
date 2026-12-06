import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getStudioSession, hasPermission } from "@/lib/auth";
import { getStorageMode, listAllArticles } from "@/lib/articleStore";
import { StudioDashboardClient } from "@/components/studio/StudioDashboardClient";

export const metadata: Metadata = {
  title: "Article Studio | Beyond Syntax Labs",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function StudioPage() {
  const user = await getStudioSession();
  if (!user) {
    redirect("/studio/login");
  }

  const all = listAllArticles();
  const visible = hasPermission(user, "article:edit_any")
    ? all
    : all.filter((a) => a.authorId === user.id);

  return (
    <StudioDashboardClient
      initialArticles={visible}
      user={user}
      storageMode={getStorageMode()}
    />
  );
}
