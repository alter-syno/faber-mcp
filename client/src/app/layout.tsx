import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Faber MCP — Skills & MCP Library",
  description:
    "Browse 32 web-accessible Faber skills, downloadable Claude/Gemini .zip archives, isolated /mcp endpoints, and 29 local MCP servers with setup guides.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${newsreader.variable}`} data-theme="dark">
      <body className="antialiased selection:bg-rose-500/25 selection:text-rose-200">
        {children}
      </body>
    </html>
  );
}
