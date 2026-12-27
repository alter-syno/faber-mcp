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
    "Browse 73 AI agent skills (61 web, 12 local) and 32 zero-config MCP servers created by alter-syno for Antigravity, Claude Code, Cursor, Windsurf, Codex, Gemini CLI, Zed, and web chats. Includes Faber Student, Faber Teacher, Faber Work & Gov, /faber-literal, and live API health status.",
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
      "73 skills and 32 zero-config MCP servers by alter-syno for local IDEs, CLIs, Claude Web, ChatGPT Web, and Gemini Web.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Faber MCP — AI Skills & MCP Server Library",
    description:
      "73 skills and 32 MCP servers by alter-syno for local IDEs, CLIs, Claude Web, ChatGPT Web, and Gemini Web.",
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
        "Browse 73 AI agent skills and 32 zero-config MCP servers by alter-syno for local IDEs, CLIs, and web chats.",
    },
    {
      "@type": "SoftwareApplication",
      name: "Faber MCP Library",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Windows, macOS, Linux, Web",
      softwareVersion: "4.0.2",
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
        "Open-source suite of 32 MCP servers and 73 AI agent skills (Faber Student, Faber Teacher, Faber Work & Gov, /faber-literal, Dev/Web/QA/Design) with one-command local installer, /connect endpoint guide, and live /health status & benchmarking page.",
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
