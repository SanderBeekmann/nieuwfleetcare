import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FleetCare Connect — LEV-vlootbeheer zonder gedoe",
  description:
    "Informatief platform voor LEV-vlootbeheerders en bedrijven. Minimaliseer downtime met ons netwerk van gecertificeerde servicepartners.",
  openGraph: {
    title: "FleetCare Connect",
    description: "LEV-vlootbeheer zonder gedoe. Realtime updates, landelijk netwerk.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl" className={inter.variable}>
      <head>
        <style
          dangerouslySetInnerHTML={{
            __html: `@import url('https://fonts.googleapis.com/css2?family=Geist:wght@100..900&display=swap');`,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
