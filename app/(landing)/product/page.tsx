import type { Metadata } from "next";
import { ProductContent } from "./_content";

export const metadata: Metadata = {
  title: "Desktop | Apsara Agentic",
  description:
    "Explore Apsara Agentic Desktop, a native workspace with Chat, Plan, and Agent modes, a split-pane Git review, artifacts, and a built-in browser.",
};

export default function ProductPage() {
  return <ProductContent />;
}
