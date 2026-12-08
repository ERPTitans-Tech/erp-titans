import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/home/Navbar";
import Footer from "@/components/layout/Footer";
import MotionProvider from "@/components/providers/MotionProvider";
import JsonLd from "@/components/seo/JsonLd";
import { organizationSchemaFor, websiteSchema } from "@/lib/seo";
import { getSite } from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// Metadata depends on the domain: erptitans.ca (Canada) or erptitans.com (US / international).
export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  // erptitans.com targets the USA first; erptitans.ca leads with Calgary and Canada.
  const homeTitle = site.isCA ? "Odoo Partner in Calgary, Canada & USA | ERP Titans" : "Odoo Implementation Partner for US & Canadian Businesses | ERP Titans";
  return {
    metadataBase: new URL(site.base),
    title: {
      default: homeTitle,
      template: "%s | ERP Titans",
    },
    description: site.isCA
      ? "ERP Titans is an official Odoo Ready Partner based in Calgary, Alberta. Odoo ERP implementation, migration, customization, support and ERP recovery for manufacturers, distributors and SMEs across Canada and the USA."
      : "Odoo implementation partner for growing US businesses: Odoo ERP implementation, migration, customization, integration, support and recovery for manufacturers and distributors across the United States and Canada.",
    applicationName: "ERP Titans",
    keywords: [
      "Odoo partner",
      "Odoo partner Calgary",
      "Odoo partner Canada",
      "Odoo partner USA",
      "Odoo implementation USA",
      "Odoo partner United States",
      "Odoo implementation partner",
      "Odoo ERP implementation",
      "Odoo consultant",
      "Odoo integrator",
      "Odoo migration",
      "Odoo support",
      "ERP recovery",
      "ERP implementation Calgary",
      "ERP Titans",
    ],
    openGraph: {
      locale: site.ogLocale,
      type: "website",
      siteName: "ERP Titans",
      title: homeTitle,
      description: site.isCA
        ? "Official Odoo Ready Partner in Calgary, Alberta. Odoo implementation, migration, support and ERP recovery across Canada and the USA."
        : "Official Odoo Ready Partner. Odoo implementation, migration, support and ERP recovery for businesses across the United States and Canada.",
    },
    twitter: {
      card: "summary_large_image",
      title: homeTitle,
      description: "Official Odoo Ready Partner. Odoo implementation, migration, support and ERP recovery.",
    },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
    category: "technology",
  };
}

import { Toaster } from 'react-hot-toast';

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const site = await getSite();
  return (
    <html lang={site.lang} className={`${inter.variable} scroll-smooth antialiased overflow-x-hidden`}>
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" crossOrigin="" />
      </head>
      <body className="min-h-screen bg-brand-bg text-brand-text font-sans flex flex-col overflow-x-hidden w-full relative">
        <JsonLd data={[organizationSchemaFor(site.isCA), websiteSchema]} />
        <Toaster position="bottom-right" />
        <MotionProvider>
          <Navbar />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
