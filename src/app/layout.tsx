import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans, Almarai } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-bricolage",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const almarai = Almarai({
  subsets: ["arabic"],
  weight: ["300", "400", "700", "800"],
  variable: "--font-almarai",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FAF8F3",
};

export const metadata: Metadata = {
  title: "Post & Toast — UGC Ads & Creator Marketing Studio",
  description:
    "We match you with real creators, not influencers. High-converting UGC ads from Cairo to MENA & global brands.",
  openGraph: {
    title: "Post & Toast — UGC Ads That Deliver Real Results",
    description:
      "Trigger the power of scroll-stopping User-Generated Content ads engineered to lower CPA and boost ROAS.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${bricolage.variable} ${plusJakarta.variable} ${almarai.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#FAF8F3] text-[#0A0A0A] antialiased">
        <LanguageProvider>
          <Navbar />
          <main className="flex-1 pt-[74px] sm:pt-[86px]">{children}</main>
          <Footer />
          <FloatingWhatsApp />
        </LanguageProvider>
      </body>
    </html>
  );
}
