import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Compare EVs — LatestEV",
  description:
    "Compare electric vehicles side by side. Detailed specs, features, pricing, and performance data for every EV available in India.",
  openGraph: {
    title: "Compare EVs — LatestEV",
    description:
      "Compare electric vehicles side by side with detailed specifications.",
  },
};

export default function CompareLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
