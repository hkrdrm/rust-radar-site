import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const description =
  "Open-source, self-hosted live US radar and hurricane tracker. NOAA MRMS radar every two minutes, National Hurricane Center storms, GOES satellite and 72-hour replay. Rust server, web map and Linux desktop app.";

export const metadata: Metadata = {
  // Absolute URLs in link previews (og:image) use the real domain, not the *.vercel.app one.
  metadataBase: new URL("https://rust-radar.bitspace.ink"),
  title: "rust-radar: your own live hurricane radar",
  description,
  openGraph: {
    title: "rust-radar",
    description,
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
