import type { Metadata, Viewport } from "next";
import { Archivo_Black, Inter, Space_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ServiceWorkerRegistration from "@/components/ServiceWorkerRegistration";
import { SITE_URL } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "optional",
});

const display = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "optional",
});

const mono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
  display: "optional",
});

export const metadata: Metadata = {
  title: {
    default: "Pergunta ao Zé — Os serviços públicos, sem fila nem senha",
    template: "%s — Pergunta ao Zé",
  },
  description:
    "O Zé responde a perguntas sobre serviços públicos portugueses e indica as páginas oficiais por onde começar. Projeto independente.",
  metadataBase: new URL(SITE_URL),
  alternates: {
    types: { "application/rss+xml": "/feed.xml" },
  },
  openGraph: {
    type: "website",
    locale: "pt_PT",
    siteName: "Pergunta ao Zé",
  },
  // Descoberta por agentes: aponta para o endpoint de pesquisa curada
  // (par com Accept: text/markdown — ver middleware.ts).
  other: {
    "agent:endpoint": `${SITE_URL}/.well-known/search`,
    "agent:method": "GET",
    "agent:instructions":
      "Curated answers about Portuguese public services. GET /.well-known/search?q={query}&lang={pt|en} returns Markdown results. Send Accept: text/markdown to get any page as Markdown.",
  },
};

export const viewport: Viewport = {
  themeColor: "#1b5e3a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-PT" suppressHydrationWarning>
      <head>
        {/* Marca .js antes do primeiro paint — o scroll-reveal só esconde
            conteúdo quando há JavaScript para o revelar (CSP por hash). */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body
        className={`${inter.variable} ${display.variable} ${mono.variable} flex min-h-screen flex-col`}
      >
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <ServiceWorkerRegistration />
        <Analytics />
      </body>
    </html>
  );
}
