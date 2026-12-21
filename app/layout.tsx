import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Provider from "./provider";
import { Toaster } from "@/components/Toaster";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PearlDesk – AI Dental Assistant Platform",
  description:
    "Simplify dental consultations, patient communication, and appointment management with PearlDesk's AI-powered dental platform.",
  alternates: {
    canonical: "https://pearldesk.vercel.app",
  },
  openGraph: {
    title: "PearlDesk – AI Dental Assistant Platform",
    description: "Smarter dental consultations and patient management.",
    url: "https://pearldesk.vercel.app",
    siteName: "PearlDesk",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Provider>{children}</Provider>
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
