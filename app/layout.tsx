import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import localFont from "next/font/local";
import { getInitialLandingLocale } from "@/utils/functions/get-initial-landing-locale";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";
import "./apsara-site.css";
import "./apsara-showcase.css";

const ubuntu = localFont({
  src: [
    { path: "./fonts/Ubuntu-Light.ttf", weight: "300", style: "normal" },
    { path: "./fonts/Ubuntu-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/Ubuntu-Medium.ttf", weight: "500", style: "normal" },
    { path: "./fonts/Ubuntu-Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-ubuntu",
  display: "swap",
});

const notoSansKhmer = localFont({
  src: "./fonts/NotoSansKhmer-Variable.ttf",
  variable: "--font-khmer",
  weight: "100 700",
  style: "normal",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "./fonts/JetBrainsMono-Variable.ttf",
  variable: "--font-jetbrains-mono",
  weight: "100 800",
  style: "normal",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const forwardedHost = requestHeaders
    .get("x-forwarded-host")
    ?.split(",")[0]
    ?.trim();
  const host = forwardedHost ?? requestHeaders.get("host") ?? "localhost:3000";
  const forwardedProtocol = requestHeaders
    .get("x-forwarded-proto")
    ?.split(",")[0]
    ?.trim();
  const protocol =
    forwardedProtocol ??
    (host.startsWith("localhost") ||
    host.startsWith("127.0.0.1") ||
    host.startsWith("[::1]")
      ? "http"
      : "https");

  let origin = "http://localhost:3000";

  try {
    origin = new URL(`${protocol}://${host}`).origin;
  } catch {
    // Keep a valid local fallback when a development proxy sends a bad host.
  }

  const socialImage = new URL("/opengraph-image", origin).toString();

  return {
    metadataBase: new URL(origin),
    title: "Apsara Agentic | Local-first coding agent for desktop and terminal",
    description:
      "Read, edit, and verify code in your local workspace with your own model provider, approval-gated diffs, and recoverable checkpoints.",
    applicationName: "Apsara Agentic",
    keywords: [
      "Apsara",
      "Apsara Agentic",
      "agentic coding",
      "local coding agent",
      "developer tools",
      "CLI assistant",
      "MCP",
      "Ollama",
    ],
    openGraph: {
      title: "Apsara Agentic | Local-first coding agent",
      description:
        "A local coding agent with your model provider, reviewable edits, and no Apsara server in the middle.",
      images: [
        {
          url: socialImage,
          width: 1200,
          height: 630,
          alt: "Apsara Agentic with Khmer-inspired pixel artwork",
        },
      ],
      siteName: "Apsara Agentic",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Apsara Agentic | Local-first coding agent",
      description:
        "Install locally, bring your own model API key or Ollama, and keep your coding workflow on your machine.",
      images: [socialImage],
    },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#12151e" },
    { media: "(prefers-color-scheme: light)", color: "#f4f2ea" },
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const initialLocale = await getInitialLandingLocale();

  return (
    <html
      lang={initialLocale}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${ubuntu.variable} ${notoSansKhmer.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-[var(--gold-dim)] selection:text-[var(--ink-primary)]">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
