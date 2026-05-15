import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "Combined Sports Coaching | Football & Multi-Sports | Runnymede & Surrey Heath",
  description:
    "Football & Multi-Sports Coaching for ages 4–13 in Runnymede & Surrey Heath. Holiday camps, 1:1 goalkeeper coaching, Girls Go Pro programme, Futsal, and more. Book your free trial with Sam Coles.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Plus Jakarta Sans — body font. Warm, humanist, readable. Not the typical AI pick. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Bebas+Neue&display=swap"
          rel="stylesheet"
        />
        {/*
          Clash Display — geometric display font used by agencies & sports brands.
          Not on Google Fonts. Load via Fontshare (free, high quality CDN).
        */}
        <link
          href="https://api.fontshare.com/v2/css?f[]=clash-display@400,500,600,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
