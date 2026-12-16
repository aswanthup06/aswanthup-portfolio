import type { Metadata } from "next";
import { createPageMetadata } from "../../lib/siteMetadata";

export const metadata: Metadata = createPageMetadata({
  title: "Projects",
  description:
    "Explore production web apps, dashboards, and component systems built by Aswanth UP using React, Next.js, TypeScript, and Tailwind CSS.",
  path: "/projects",
});

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
