import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { draftMode } from "next/headers";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ColorProvider from "@/components/ColorProvider";
import VisualEditingWrapper from "@/components/VisualEditing";
import { getSiteSettings } from "@/lib/site-settings";
import { urlFor } from "@/lib/sanity/client";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3001';
  const title = settings.title || 'Grace Community Church';
  const description = settings.description || 'A welcoming community of believers committed to following Jesus and sharing His love.';
  
  // Get logo URL if available - use urlFor helper to construct proper Sanity image URL
  let logoUrl = `${siteUrl}/favicon.ico`;
  if (settings.logo && (settings.logo.asset?._ref || settings.logo.asset?.url)) {
    try {
      // The logo object from Sanity should have the asset reference
      // Use urlFor to construct the proper image URL with optimization
      const imageUrl = urlFor(settings.logo)
        .width(1200)
        .height(630)
        .fit('max')
        .auto('format')
        .url();
      logoUrl = imageUrl || logoUrl;
    } catch (error) {
      // Fallback to direct URL if urlFor fails or if URL is already a full URL
      if (settings.logo.asset?.url) {
        logoUrl = settings.logo.asset.url;
      }
    }
  }

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: title,
      template: `%s | ${title}`,
    },
    description,
    keywords: ['church', 'community', 'faith', 'worship', 'sermons', 'ministry', 'Christian', 'bible study', 'prayer', 'church events', 'biblical teaching'],
    authors: [{ name: settings.siteName || title }],
    creator: settings.siteName || title,
    publisher: settings.siteName || title,
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url: siteUrl,
      siteName: settings.siteName || title,
      title,
      description,
      images: [
        {
          url: logoUrl,
          width: 1200,
          height: 630,
          alt: settings.siteName || title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [logoUrl],
      creator: '@church', // Update with actual Twitter handle if available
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
    icons: {
      icon: '/favicon.ico',
      apple: '/favicon.ico',
    },
    verification: {
      // Add verification codes if you have them
      // google: 'your-google-verification-code',
      // yandex: 'your-yandex-verification-code',
      // bing: 'your-bing-verification-code',
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSiteSettings();
  const { isEnabled: isDraftMode } = await draftMode();

  return (
    <html
      lang="en"
      style={
        {
          '--color-primary-button': settings.colors.primaryButton,
          '--color-primary-button-hover': settings.colors.primaryButtonHover,
          '--color-text-primary': settings.colors.textPrimary,
          '--color-text-secondary': settings.colors.textSecondary,
          '--color-background-custom': settings.colors.background,
        } as React.CSSProperties
      }
    >
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        style={{
          backgroundColor: settings.colors.background,
          color: settings.colors.textPrimary,
        }}
      >
        <ColorProvider>
          {isDraftMode && <VisualEditingWrapper />}
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </ColorProvider>
      </body>
    </html>
  );
}
