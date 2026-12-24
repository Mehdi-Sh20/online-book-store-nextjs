
import "./globals.css";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import PersonalLayout from "../components/PersonalLayout";
import { ContextProvider } from "../Context/ContextProvider";

// Google Fonts:
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Metadata for Next.js 16
export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  
  title: "Book Store App / Magic Blue Stone",
  description: "An educational bookstore project inspired by modern e-commerce designs",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32", type: "image/ico" },
      { url: "/favicon.ico", sizes: "16x16", type: "image/ico" },
    ],
    apple: "/apple-touch-icon.png",
    shortcut: "/favicon.ico",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  
  return (
    <html lang="en" 
      className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        <meta charSet="UTF-8" />
        <meta name="theme-color" content="#ffffff" />
        {/* Font Awesome: */}
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"/>
        {/* Preconnect Google Fonts: */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased font-[var(--font-geist-sans)]">

        <ContextProvider>
          <PersonalLayout>{children}</PersonalLayout>
        </ContextProvider>

      </body>
    </html>
  );
}
