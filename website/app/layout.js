import { Inter, Spectral } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--sans" });
const spectral = Spectral({ subsets: ["latin"], weight: ["500"], variable: "--serif" });

export const metadata = {
  title: "StackPilot — self-hosted AI support assistant",
  description:
    "A RAG-powered chat widget that learns from your website and docs. Runs on your own server with Ollama, pgvector and n8n. One script tag, one deploy command.",
};

export const viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${spectral.variable}`}>
      <body>{children}</body>
    </html>
  );
}
