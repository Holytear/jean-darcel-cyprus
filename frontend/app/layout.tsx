import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://jeandarcelcyprus.com'),
  title: {
    default: "Jean d'Arcel Clinique | Medikal Estetik ve Güzellik Merkezi",
    template: "%s | Jean d'Arcel Clinique"
  },
  description: "Jean d'Arcel Clinique, 1993'ten beri Kıbrıs'ta lazer epilasyon, HydraSense cilt yenileme, fraksiyonel CO2 lazer, dolgu, kimyasal peeling ve daha fazlası ile hizmetinizdedir.",
  keywords: "lazer epilasyon kıbrıs, cilt bakımı kıbrıs, dolgu kıbrıs, fraksiyonel lazer, hydrasense, jean d'arcel, medikal estetik, girne estetik, kuzey kıbrıs estetik",
  authors: [{ name: "Jean d'Arcel Clinique" }],
  creator: "Jean d'Arcel Clinique",
  publisher: "Jean d'Arcel Clinique",
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "https://jeandarcelcyprus.com",
    title: "Jean d'Arcel Clinique | Medikal Estetik ve Güzellik Merkezi",
    description: "Jean d'Arcel Clinique, 1993'ten beri Kıbrıs'ta lazer epilasyon, HydraSense cilt yenileme, fraksiyonel CO2 lazer, dolgu, kimyasal peeling ve daha fazlası ile hizmetinizdedir.",
    siteName: "Jean d'Arcel Clinique",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jean d'Arcel Clinique | Medikal Estetik ve Güzellik Merkezi",
    description: "Jean d'Arcel Clinique, 1993'ten beri Kıbrıs'ta lazer epilasyon, HydraSense cilt yenileme, fraksiyonel CO2 lazer, dolgu, kimyasal peeling ve daha fazlası ile hizmetinizdedir.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className={`${inter.variable} font-sans antialiased`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}

