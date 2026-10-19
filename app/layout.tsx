import type { Metadata, Viewport } from "next";
import { Inter_Tight } from "next/font/google";
import { resumeData } from "@/data/resume";
import "./globals.css";

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-inter-tight",
  display: "swap",
});

export const metadata: Metadata = {
  title: resumeData.seo.title,
  description: resumeData.seo.description,
  keywords: resumeData.seo.keywords,
  authors: [{ name: resumeData.name }],
  creator: resumeData.name,
  metadataBase: new URL("https://charvimantri.dev"),
  openGraph: {
    title: resumeData.seo.title,
    description: resumeData.seo.description,
    type: "website",
    locale: "en_US",
    siteName: `${resumeData.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: resumeData.seo.title,
    description: resumeData.seo.description,
  },
  icons: {
    icon: "/icon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#E8E6E1",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} font-sans scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#E8E6E1] text-[#0D0D0D] selection:bg-[#0D0D0D] selection:text-[#E8E6E1]">
        {children}
      </body>
    </html>
  );
}
