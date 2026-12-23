import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://shahzaibyy.github.io/mergepath/"),
  title: "Kingtile – Merge Number Puzzle | Play Online & Download",
  description:
    "Play Kingtile, the addictive number merge puzzle game. Merge tiles, explore challenging levels, unlock themes, and enjoy a free interactive online demo.",
  keywords: [
    "Kingtile",
    "Merge Number Puzzle",
    "2048 puzzle game",
    "offline puzzle game",
    "Android puzzle game",
    "number merge",
  ],
  icons: {
    icon: [
      { url: "/icons/favicon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png" }],
  },
  openGraph: {
    type: "website",
    title: "Kingtile – Merge Number Puzzle | Play Online & Download",
    description:
      "Play Kingtile, the addictive number merge puzzle game. Merge tiles, explore challenging levels, unlock themes, and enjoy a free interactive online demo.",
    images: [
      {
        url: "/images/feature-graphic.png",
        width: 1024,
        height: 500,
        alt: "Kingtile: Merge Number Puzzle — Slide, Merge, Be King",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kingtile – Merge Number Puzzle | Play Online & Download",
    description:
      "Merge tiles, explore 36 levels across 3 board sizes, rescue characters, and play a free interactive demo online.",
    images: ["/images/feature-graphic.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-purple-200 selection:text-[#131A2E]">
        {children}
      </body>
    </html>
  );
}
