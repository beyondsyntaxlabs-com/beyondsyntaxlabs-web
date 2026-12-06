import type { ReactNode } from "react";
import { ProductionCallout } from "@/components/common/ProductionCallout";

type ArticleCalloutProps = {
  children: ReactNode;
  title: string;
  variant: "insight" | "warning";
};

export function ArticleCallout({ children, title, variant }: ArticleCalloutProps) {
  return (
    <div className="my-6">
      <ProductionCallout
        variant={variant === "insight" ? "insight" : "warning"}
        title={title}
      >
        {children}
      </ProductionCallout>
    </div>
  );
}
