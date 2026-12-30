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

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://fabermcp.vercel.app").replace(
  /\/+$/,
  "",
);
const GOOGLE_VERIFICATION =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "n4IbAxGUI2dQJHsZ3ov6QvBI4ChZQ__1xzUOYbMtGuk";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Faber MCP — AI Skills & Local/Remote MCP Server Library",
    template: "%s | Faber MCP",
  },
  description:
    "Browse 1,097 AI agent skills (1,065 web, 32 local) and 147 MCP & suite packages created by alter-syno — covering Local Dev MCPs (Git, Test, Deps, Perf, Mock, Media, SSH, Cron, AST, Schema, Cert, Bench-DB, i18n, Backup, SysInfo, Regex, OpenAPI, Fonts, Scaffold, Diff), Cloud, Data-Eng, Rust-Go, UX-Res, Freelance, 3D-Art, Swim-Tri, Aquatic, Plant-In, Board-RPG, Arch, Sec-Dev, AI-Eng, Mobile, QA-Auto, Design-Sys, Marketing, Ecom, Sales, Photo, Video, Podcast, Events, Teach-Tech, Fitness, Outdoor, DIY Wood, Cycling, Chess, Baking, Non-Tech Guides, Browser, and Dev/Web/QA.",
  keywords: [
    "Faber MCP",
    "MCP server",
    "Model Context Protocol",
    "AI coding skills",
    "Claude skills",
    "Gemini connectors",
    "Antigravity plugins",
    "Cursor MCP",
    "local SQL MCP",
    "MongoDB MCP",
    "developer tools",
  ],
  authors: [{ name: "alter-syno", url: "https://github.com/alter-syno" }],
  creator: "alter-syno",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  verification: { google: GOOGLE_VERIFICATION },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Faber MCP",
    title: "Faber MCP — AI Skills & MCP Server Library",
    description:
      "1,097 skills and 147 MCP & suite packages by alter-syno for local IDEs, CLIs, Claude Web, ChatGPT Web, and Gemini Web.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Faber MCP — AI Skills & MCP Server Library",
    description:
      "1,097 skills and 147 MCP & suite packages by alter-syno for local IDEs, CLIs, Claude Web, ChatGPT Web, and Gemini Web.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "Faber MCP",
      url: SITE_URL,
      description:
        "Browse 1,097 AI agent skills and 147 MCP & suite packages by alter-syno for local IDEs, CLIs, and web chats.",
    },
    {
      "@type": "SoftwareApplication",
      name: "Faber MCP Library",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Windows, macOS, Linux, Web",
      softwareVersion: "6.1.0",
      url: SITE_URL,
      codeRepository: "https://github.com/alter-syno/faber-mcp",
      license: "https://opensource.org/licenses/MIT",
      author: {
        "@type": "Person",
        name: "alter-syno",
        url: "https://github.com/alter-syno",
        sameAs: ["https://github.com/alter-syno"],
      },
      sameAs: ["https://github.com/alter-syno/faber-mcp"],
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      description:
        "Open-source suite of 147 MCP & suite packages and 1,097 AI agent skills covering Local Dev MCPs (20 local dev/ops + 12 DB/env/docker/browser), Cloud, Data-Eng, Rust-Go, UX-Res, Freelance, 3D-Art, Swim-Tri, Aquatic, Plant-In, Board-RPG, Engineering, Growth & Media, Everyday & Craft, Non-Tech Guides, and Dev/Web/QA.",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${newsreader.variable}`} data-theme="dark">
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
