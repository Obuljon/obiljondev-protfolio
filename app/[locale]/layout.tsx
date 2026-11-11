import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import "../globals.css";
import { getMessages } from "next-intl/server";
import { routing } from "@/i18n/routing";
import Navbor from "@/components/Navbor";
import Footer from "@/components/Footer";
import { Providers } from "@/components/providers";
import { siteName, siteUrl } from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: siteName, template: "%s" },
  description: "Obiljon Rakhimov — FullStack Developer. Obiljon Dev portfolio.",
  applicationName: siteName,
  authors: [{ name: "Obiljon Rakhimov" }],
  creator: "Obiljon Rakhimov",
  publisher: "Obiljon Rakhimov",
  icons: {
    icon: [{ url: "/favicon.ico" }, { url: "/binary.png", type: "image/png" }],
    apple: "/binary.png",
  },
  robots: { index: true, follow: true },
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const messages = await getMessages({ locale });
  return (
    <html
      lang={locale}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <Providers>
          <NextIntlClientProvider locale={locale} messages={messages}>
            <div className="min-h-screen bg-background transition-colors duration-300">
              <Navbor />
              {children}
              <Footer />
            </div>
          </NextIntlClientProvider>
        </Providers>
      </body>
    </html>
  );
}
