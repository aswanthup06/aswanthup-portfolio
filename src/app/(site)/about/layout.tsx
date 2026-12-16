import type { Metadata } from "next";
import { createPageMetadata } from "../../lib/siteMetadata";

export const metadata: Metadata = createPageMetadata({
  title: "About",
  description:
    "Learn more about Aswanth UP — UI Developer specializing in React, Next.js, TypeScript, Tailwind CSS, and production web interfaces.",
  path: "/about",
});

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
