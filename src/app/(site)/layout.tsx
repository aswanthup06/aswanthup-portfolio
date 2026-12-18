import type { Metadata } from "next";

import { Inter } from "next/font/google";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ChatWidget from "../components/ChatWidget";
import ZenowaySpotlight from "../components/ZenowaySpotlight";
import { ContactModalProvider } from "../context/ContactModalContext";
import { ModalProvider } from "../context/ModalContext";
import { ThemeProvider } from "../context/ThemeContext";

import GlobalSmoothScroll from "../components/GlobalSmoothScroll";
import ClarityAnalytics from "../components/ClarityAnalytics";

import "../globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const creatoDisplay = localFont({
  src: [
    { path: "../fonts/creato-display/CreatoDisplay-Regular.otf", weight: "400", style: "normal" },
    { path: "../fonts/creato-display/CreatoDisplay-Medium.otf", weight: "500", style: "normal" },
    { path: "../fonts/creato-display/CreatoDisplay-Bold.otf", weight: "700", style: "normal" },
    { path: "../fonts/creato-display/CreatoDisplay-ExtraBold.otf", weight: "800", style: "normal" },
  ],
  display: "swap",
  variable: "--font-creato-display",
});

const siteUrl = "https://www.aswanthup.online";
const ogImage = `${siteUrl}/og-image.jpg`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Aswanth UP | UI/UX Designer & UI Developer",
    template: "%s | Aswanth UP",
  },

  description:
    "Portfolio of Aswanth UP, a UI/UX Designer & UI Developer specializing in product UX flows, Figma design systems, React, Next.js, TypeScript, and Tailwind CSS.",

  keywords: [
    "Aswanth UP",
    "UX Designer",
    "UI/UX Designer",
    "UI Developer",
    "Design Systems",
    "Figma",
    "Design-to-Code",
    "TypeScript",
    "React Developer",
    "Next.js Developer",
    "Tailwind CSS",
    "Frontend Developer",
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

    title: "Aswanth UP | UI/UX Designer & UI Developer",

    description:
      "Explore the portfolio of Aswanth UP featuring product UX case studies, Figma design systems, React, Next.js, TypeScript, and Tailwind CSS web applications.",

    images: [
      {
        url: ogImage,
        secureUrl: ogImage,
        width: 1200,
        height: 630,
        alt: "Aswanth UP — UI/UX Designer & UI Developer",
        type: "image/jpeg",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Aswanth UP | UI/UX Designer & UI Developer",

    description:
      "Portfolio showcasing product UX case studies, Figma design systems, React, Next.js, and TypeScript frontend engineering.",

    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: "Aswanth UP — UI/UX Designer & UI Developer",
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
      data-theme="blue"
      data-radius="rounded"
      className={`${inter.variable} ${creatoDisplay.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('portfolio-theme');var v=['blue','obsidian','emerald','darkroom','newsprint','oxblood','graphite'];document.documentElement.setAttribute('data-theme',v.indexOf(t)!==-1?t:'blue');var r=localStorage.getItem('portfolio-radius');document.documentElement.setAttribute('data-radius',r==='small'?'small':'rounded');}catch(e){}})();`,
          }}
        />
      </head>
      <body className={`${inter.className} ${inter.variable} ${creatoDisplay.variable}`}>
        <ThemeProvider>
          <GlobalSmoothScroll />
          <ModalProvider>
            <ContactModalProvider>
              <Navbar />

              <main id="main-content" className="flex-1 w-full">
                {children}
              </main>

              <Footer />
              <ZenowaySpotlight />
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