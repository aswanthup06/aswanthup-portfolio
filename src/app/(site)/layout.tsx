import type { Metadata } from "next";

import { Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ChatWidget from "../components/ChatWidget";
import { ContactModalProvider } from "../context/ContactModalContext";
import { ModalProvider } from "../context/ModalContext";
import { ThemeProvider } from "../context/ThemeContext";

import GlobalSmoothScroll from "../components/GlobalSmoothScroll";
import ClarityAnalytics from "../components/ClarityAnalytics";

import "../globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk",
});

const siteUrl = "https://www.aswanthup.online";
const ogImage = `${siteUrl}/og-image.jpg`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Aswanth UP | UI Developer · Design-to-Code",
    template: "%s | Aswanth UP",
  },

  description:
    "Portfolio of Aswanth UP, a UI Developer with a strong UX design background, specializing in React, Next.js, Tailwind CSS, web applications, and modern user experiences.",

  keywords: [
    "Aswanth UP",
    "UI Developer",
    "UI Designer",
    "UI UX Designer",
    "React Developer",
    "Next.js Developer",
    "Tailwind CSS",
    "Frontend Developer",
    "Web Designer",
    "Web Developer",
    "Portfolio",
    "Kozhikode",
    "Kerala",
  ],

  authors: [
    {
      name: "Aswanth UP",
      url: siteUrl,
    },
  ],

  creator: "Aswanth UP",
  publisher: "Aswanth UP",

  alternates: {
    canonical: "./",
  },

  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Aswanth UP Portfolio",
    locale: "en_US",

    title: "Aswanth UP | UI Developer · Design-to-Code",

    description:
      "Explore the portfolio of Aswanth UP featuring UI/UX design, web development, React, Next.js, and modern digital experiences.",

    images: [
      {
        url: ogImage,
        secureUrl: ogImage,
        width: 1200,
        height: 630,
        alt: "Aswanth UP — UI Developer · Design-to-Code",
        type: "image/jpeg",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Aswanth UP | UI Developer · Design-to-Code",

    description:
      "Portfolio showcasing UI/UX design, React development, Next.js projects, and modern digital experiences.",

    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: "Aswanth UP — UI Developer · Design-to-Code",
      },
    ],
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  category: "Technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="obsidian"
      data-radius="rounded"
      className={spaceGrotesk.variable}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('portfolio-theme');var v=['emerald','blue','indigo','terracotta','obsidian'];document.documentElement.setAttribute('data-theme',v.indexOf(t)!==-1?t:'obsidian');var r=localStorage.getItem('portfolio-radius');document.documentElement.setAttribute('data-radius',r==='small'?'small':'rounded');}catch(e){}})();`,
          }}
        />
      </head>
      <body className={`${spaceGrotesk.className} ${spaceGrotesk.variable}`}>
        <ThemeProvider>
          <GlobalSmoothScroll />
          <ModalProvider>
            <ContactModalProvider>
              <Navbar />

              <main id="main-content" className="flex-1 w-full">
                {children}
              </main>

              <Footer />
              <ChatWidget />
            </ContactModalProvider>
          </ModalProvider>
        </ThemeProvider>

        <Analytics />
        <SpeedInsights />
        <ClarityAnalytics />
      </body>
    </html>
  );
}