import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import ProfileProvider from "@/lib/context/ProfileContext";
import CustomCursor from "@/components/animations/CustomCursor";
import AnimatedBackground from "@/components/animations/AnimatedBackground";

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Alifatur Al Farizi - Software Engineer & Web Developer",
  description: "Fresh graduate software engineer with expertise in web development, backend systems, and modern technologies. Currently open for opportunities.",
  openGraph: {
    title: "Alifatur Al Farizi - Portfolio",
    description: "Software Engineer & Web Developer Portfolio",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />
      </head>
      <body className="min-h-full flex flex-col overflow-x-hidden relative">
        <AnimatedBackground />
        <ProfileProvider>
          {children}
          <CustomCursor />
        </ProfileProvider>
        <Script
          strategy="lazyOnload"
          src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"
        />
        <Script
          strategy="lazyOnload"
          src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js"
        />
      </body>
    </html>
  );
}
