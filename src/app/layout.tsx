import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/contexts/LanguageContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Eunyoung Kim — Portfolio",
  description: "Software Engineer portfolio of Eunyoung Kim. Full-stack developer with experience in NLP, data engineering, and web development.",
  openGraph: {
    title: "Eunyoung Kim — Portfolio",
    description: "Software Engineer portfolio of Eunyoung Kim. Full-stack developer with experience in NLP, data engineering, and web development.",
    url: "https://eunyoung-kim.vercel.app",
    siteName: "Eunyoung Kim",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Eunyoung Kim — Portfolio",
    description: "Software Engineer portfolio of Eunyoung Kim.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0d1117] text-[#e6edf3]">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
