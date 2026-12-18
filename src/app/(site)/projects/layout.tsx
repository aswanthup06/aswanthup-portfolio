import type { Metadata } from "next";
import { createPageMetadata } from "../../lib/siteMetadata";

export const metadata: Metadata = createPageMetadata({
  title: "Projects",
  description:
    "Explore UX/UI case studies, Figma design systems, SaaS dashboards, and web apps built by Aswanth UP using Figma, React, Next.js, TypeScript, and Tailwind CSS.",
  path: "/projects",
});

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
