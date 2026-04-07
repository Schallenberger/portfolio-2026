import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";

import "./globals.css";

const mono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Bruno Schallenberger",
  description: "Software Engineer portfolio (Full‑Stack).",
  openGraph: {
    title: "Bruno Schallenberger",
    description: "Software Engineer portfolio (Full‑Stack).",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt" className={mono.variable}>
      <body>{children}</body>
    </html>
  );
}

