import type { Metadata } from "next";
import { createPageMetadata } from "../../lib/siteMetadata";

export const metadata: Metadata = createPageMetadata({
  title: "About",
  description:
    "Learn more about Aswanth UP — UI/UX Designer & UI Developer specializing in UX workflows, Figma design systems, React, Next.js, TypeScript, and Tailwind CSS.",
  path: "/about",
});

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
