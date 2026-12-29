import type { Metadata, Viewport } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { site } from "@/config/site";
import { BusinessSchema } from "@/components/shared/business-schema";
import { playfulHeading, playfulBody, playfulScript } from "@/lib/home-fonts";
import "./globals.css";
const heading = Fraunces({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
  style: ["normal", "italic"],
});
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "BERRYLIPS — A Little Berry Happiness", template: "%s | BERRYLIPS" },
  description: site.description,
  robots: { index: site.allowIndexing, follow: site.allowIndexing },
  openGraph: {
    title: "BERRYLIPS — A Little Berry Happiness",
    description: site.description,
    type: "website",
    locale: "en_LK",
    siteName: site.name,
    images: [
      {
        url: `${site.url}/images/hero/waffle.webp`,
        width: 1536,
        height: 1024,
        alt: "BERRYLIPS strawberry waffle concept",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#FFF8F0" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${heading.variable} ${body.variable} ${playfulHeading.variable} ${playfulBody.variable} ${playfulScript.variable}`}
    >
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <BusinessSchema />
      </body>
    </html>
  );
}
