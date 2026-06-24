import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { LobbyPill } from "@/components/layout/LobbyPill";
import { MainContent } from "@/components/layout/MainContent";
import { Navigation } from "@/components/layout/Navigation";
import { PageTransition } from "@/components/layout/PageTransition";
import { ConvexClientProvider } from "@/components/providers/ConvexClientProvider";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "No Signal Still Feeling",
  description: "A Broadcast in Orange — an exhibition experience",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="grain-overlay min-h-screen">
        <ConvexClientProvider>
          <Navigation />
          <LobbyPill />
          <PageTransition>
            <MainContent>{children}</MainContent>
          </PageTransition>
        </ConvexClientProvider>
      </body>
    </html>
  );
}
