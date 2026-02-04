import type { Metadata } from "next";
import { Geist, Geist_Mono, Poppins } from "next/font/google";
import "./globals.css";
import { NavigatorProvider } from "../context/NavigatorContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["400", "300"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "La Cumbre Global de Liderazgo México",
  description:
    "Una experiencia que conecta mente, propósito y liderazgo.La oportunidad de tu año para inspirarte, equiparte y expandir tu influencia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${poppins.variable} antialiased`}
      >
        <NavigatorProvider>{children}</NavigatorProvider>
      </body>
    </html>
  );
}
