import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Konfigurasi font lokal sesuai dengan folder dan file milikmu
const aeonik = localFont({
  src: [
    {
      path: "./font/AeonikTRIAL-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./font/AeonikTRIAL-Bold.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "./font/AeonikTRIAL-Light.otf",
      weight: "300",
      style: "normal",
    }
  ],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Eliza Talent Sirait | Portfolio",
  description: "Portfolio of Eliza Talent Sirait, Frontend Developer & UI/UX Enthusiast",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${aeonik.className} bg-tertiary text-primary antialiased`}>
        {children}
      </body>
    </html>
  );
}