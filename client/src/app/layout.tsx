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
  metadataBase: new URL("https://fabermcp.vercel.app"),
  title: "Faber MCP — Web Skills & MCP Library",
  description:
    "Browse 32 web-ready Faber skills, zip them live from GitHub for Claude & Gemini slash commands, and copy isolated /mcp endpoints.",
  openGraph: {
    title: "Faber MCP — Web Skills & MCP Library",
    description:
      "Browse 32 web-ready Faber skills, zip them live from GitHub, and copy isolated /mcp URLs.",
    url: "https://fabermcp.vercel.app",
    siteName: "Faber MCP",
    images: [{ url: "/logo.png", width: 256, height: 256, alt: "Faber MCP" }],
  },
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
