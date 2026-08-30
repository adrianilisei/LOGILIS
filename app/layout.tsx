import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next"
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LOGILIS - Livrăm calitate, nu doar marfă",
  description: "Partenerul tău de încredere în logistică și transport. Predominăm în zona Moldovei și oferim soluții flexibile pentru clienții noștri.",
  icons: {
    icon: "/favicon.ico",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-white antialiased`}
      >
        {children}
        <Analytics />
        <script src="https://widget.termene.ro/verified-badge/24F0c3vPU1MbbPFmwK33IdU6ZjBxzcHl90Pe9Fc-KC8.js" async></script>
      </body>
    </html>
  );
}
