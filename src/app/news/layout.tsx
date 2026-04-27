import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "EV News — LatestEV",
  description:
    "Stay updated with the latest electric vehicle news from India. Daily updates on EV launches, policy changes, technology, and industry trends.",
  openGraph: {
    title: "EV News — LatestEV",
    description:
      "Latest electric vehicle news from India, updated daily.",
  },
};

export default function NewsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
