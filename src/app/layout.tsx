import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { InteractiveBackground } from "@/components/InteractiveBackground";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bayastan Abakirov | Frontend Engineer",
  description: "Portfolio of Bayastan Abakirov, a Frontend Engineer specializing in modern web and mobile applications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} antialiased dark`}
    >
      <body className="min-h-screen bg-transparent text-foreground selection:bg-accent/30 selection:text-white font-sans overflow-x-hidden">
        <InteractiveBackground />
        {children}
      </body>
    </html>
  );
}
