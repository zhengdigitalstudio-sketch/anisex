import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "PT. Anis Export Indonesia - We take your business to next level",
  description:
    "PT. Anis Export Indonesia — Indonesian exporter of thermal coal, coking coal and anthracite coal. Consistent specifications, independent quality analysis, and complete export documentation for importers worldwide.",
  keywords: [
    "export indonesia",
    "thermal coal",
    "coking coal",
    "anthracite coal",
    "indonesian coal",
    "coal exporter",
    "steam coal",
    "metallurgical coal",
  ],
  icons: {
    icon: "/images/cropped-WhatsApp-Image-2022-07-16-at-21.53.33-1-32x32.jpeg",
  },
  openGraph: {
    title: "PT. Anis Export Indonesia",
    description:
      "Indonesian exporter of thermal, coking and anthracite coal — consistent specifications and complete export documentation for importers worldwide.",
    siteName: "Export Indonesia",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${fraunces.variable} font-sans antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
