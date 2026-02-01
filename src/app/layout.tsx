import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

// Font Optimization
const inter = Inter({
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: '--font-outfit',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#4f46e5',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://career-guidance-ai.vercel.app'), // Replace with actual domain later
  title: {
    default: "CareerCompass AI - Career Guidance for Indian Students",
    template: "%s | CareerCompass AI"
  },
  description: "India's most advanced AI career guidance platform. Get personalized career roadmaps, college recommendations, and exam preparation strategies from 10th class to UPSC.",
  keywords: [
    "career guidance india",
    "career counselling",
    "AI career mentor",
    "college admission",
    "after 10th options",
    "after 12th options",
    "UPSC preparation",
    "JEE preparation",
    "NEET preparation",
    "government jobs"
  ],
  authors: [{ name: "CareerCompass AI Team" }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://career-guidance-ai.vercel.app",
    siteName: "CareerCompass AI",
    title: "CareerCompass AI - Chart Your Future",
    description: "Personalized AI career roadmaps for Indian students.",
    images: [
      {
        url: "/og-image.png", // We should ensure this exists
        width: 1200,
        height: 630,
        alt: "CareerCompass AI"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "CareerCompass AI",
    description: "AI-powered career guidance for Indian students",
    creator: "@CareerCompassAI",
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${outfit.variable} antialiased bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans`}>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
