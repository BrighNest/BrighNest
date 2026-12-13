import type { Metadata } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import { ClickTracker } from "@/components/seo/ClickTracker";
import { GA_ID } from "@/lib/analytics";
import { Bricolage_Grotesque, Manrope } from "next/font/google";
import { BUSINESS, OG_IMAGE, SITE_URL } from "@/lib/constants";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const body = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "BrighNest Cleaning | Home & Office Cleaning in Levittown, PA",
    template: "%s",
  },
  description:
    "Residential, commercial & specialty cleaning across Bucks County, Greater Philadelphia & nearby NJ. Licensed & insured. Request your free quote today.",
  applicationName: BUSINESS.name,
  authors: [{ name: BUSINESS.name }],
  openGraph: {
    type: "website",
    siteName: BUSINESS.name,
    locale: "en_US",
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image", images: [OG_IMAGE] },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        {children}
        {GA_ID && <ClickTracker />}
      </body>
      {GA_ID && <GoogleAnalytics gaId={GA_ID} />}
    </html>
  );
}
