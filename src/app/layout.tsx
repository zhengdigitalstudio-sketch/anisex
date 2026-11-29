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
    "PT. Anis Export Indonesia — Indonesian exporter of coconut derivative products, spices, fruits, charcoal briquettes, oils and more. We prepare the needs of importers from all over the world.",
  keywords: [
    "export indonesia",
    "coconut derivative",
    "spices",
    "charcoal briquettes",
    "coconut oil",
    "indonesian fruits",
  ],
  icons: {
    icon: "/images/cropped-WhatsApp-Image-2022-07-16-at-21.53.33-1-32x32.jpeg",
  },
  openGraph: {
    title: "PT. Anis Export Indonesia",
    description:
      "We take your business to next level. Exporting quality Indonesian natural products to the world.",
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
