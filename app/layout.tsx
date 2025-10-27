import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({ 
  subsets: ["latin"],
  variable: '--font-space-grotesk',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Infinite Imagination Battle Arena | Create, Battle, Earn on Solana",
  description: "Design unique characters and skills from imagination. Battle in AI-powered text narratives. Own NFTs on Solana. Earn $BATTLE tokens. Join the revolution.",
  keywords: ["Web3 Gaming", "NFT", "Solana", "AI RPG", "Battle Arena", "Blockchain Gaming", "Play to Earn"],
  authors: [{ name: "IIBA Team" }],
  openGraph: {
    title: "Infinite Imagination Battle Arena - Your Imagination is Your Weapon",
    description: "Create characters from pure imagination. Battle with AI narration. Own everything as NFTs. Built on Solana.",
    url: "https://iiba.io",
    siteName: "Infinite Imagination Battle Arena",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Infinite Imagination Battle Arena",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Infinite Imagination Battle Arena",
    description: "Where imagination becomes reality. Create, battle, earn.",
    images: ["/twitter-card.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "VideoGame",
              "name": "Infinite Imagination Battle Arena",
              "genre": "RPG, Web3, Battle Arena",
              "platform": "Web, Solana Blockchain",
              "description": "AI-powered RPG where players create characters and skills from imagination"
            })
          }}
        />
      </head>
      <body className="font-sans">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary-purple focus:text-white focus:rounded-lg">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}

