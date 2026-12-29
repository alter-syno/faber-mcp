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
    "Browse 747 AI agent skills (735 web, 12 local) and 97 MCP & suite packages created by alter-syno — covering Non-Tech Beginner Guides (Phone, PC, Office, AI, Online Life), Travel, Wedding, Beauty, Baby, Host, Local Biz, Speak, Commute, Debunk, Think, Story, Memory, Spaces, Civic, Vintage, Sky, Craft Bar, Green, Everyday Life, Product, Data, Career, Writing, Cyber, Home, Comm, DevOps, Utilities, Productivity, Student, Teacher, Work & Gov, Finance, Creator, Legal Plain, Health Info, Studio, Real-World Domains, Browser, and Dev/Web/QA.",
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
      "747 skills and 97 MCP & suite packages by alter-syno for local IDEs, CLIs, Claude Web, ChatGPT Web, and Gemini Web.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Faber MCP — AI Skills & MCP Server Library",
    description:
      "747 skills and 97 MCP & suite packages by alter-syno for local IDEs, CLIs, Claude Web, ChatGPT Web, and Gemini Web.",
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
        "Browse 747 AI agent skills and 97 MCP & suite packages by alter-syno for local IDEs, CLIs, and web chats.",
    },
    {
      "@type": "SoftwareApplication",
      name: "Faber MCP Library",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Windows, macOS, Linux, Web",
      softwareVersion: "5.8.0",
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
        "Open-source suite of 97 MCP & suite packages and 747 AI agent skills covering Non-Tech Beginner Guides (Phone, PC, Office, AI, Online Life), Travel, Wedding, Beauty, Baby, Host, Local Biz, Speak, Commute, Debunk, Think, Story, Memory, Spaces, Civic, Vintage, Sky, Craft Bar, Green, Everyday Life, Product, Data, Career, Writing, Cyber, Home, Comm, DevOps, Utilities, Productivity, Education, Work, Finance, Creator, Legal Plain, Health Info, Real-World Domains, Browser, and Dev/Web/QA.",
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
