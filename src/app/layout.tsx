import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { PageTransitionProvider } from "@/components/providers/page-transition-provider";
import { SITE } from "@/lib/constants";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${SITE.name} | ${SITE.title}`,
  description: SITE.tagline,
  keywords: [
    "Backend Engineer",
    "Java",
    "Spring Boot",
    "Microservices",
    "Distributed Systems",
    "SAP BTP",
    "Cloud Engineering",
    "System Design",
    "Surbhi Jain",
  ],
  authors: [{ name: SITE.name, url: SITE.linkedin }],
  creator: SITE.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    title: `${SITE.name} | ${SITE.title}`,
    description: SITE.tagline,
    siteName: `${SITE.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} | ${SITE.title}`,
    description: SITE.tagline,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${geistMono.variable} bg-background text-foreground antialiased`}
      >
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SmoothScrollProvider>
          <PageTransitionProvider>{children}</PageTransitionProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
