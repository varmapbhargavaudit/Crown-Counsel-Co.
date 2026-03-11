import type { Metadata } from "next";
import { Inter, Playfair_Display, Cormorant_Garamond, Lato } from "next/font/google";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["700"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Crown Counsel & Co. - Global Wealth & Investment Advisory",
  description: "Premier global wealth and investment advisory firm specializing in alternative investment strategies for sophisticated investors and family offices. Build wealth beyond markets with institutional-grade opportunities.",
  keywords: [
    "wealth advisory",
    "investment management", 
    "alternative investments",
    "real estate private equity",
    "precious metals",
    "family office",
    "sophisticated investors",
    "global wealth management",
    "capital preservation",
    "generational wealth",
    "institutional investments",
    "Crown Counsel & Co."
  ],
  authors: [{ name: "Crown Counsel & Co." }],
  creator: "Crown Counsel & Co.",
  publisher: "Crown Counsel & Co.",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://crowncounsel.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Crown Counsel & Co. - Global Wealth & Investment Advisory",
    description: "Premier global wealth and investment advisory firm specializing in alternative investment strategies for sophisticated investors and family offices. Build wealth beyond markets with institutional-grade opportunities.",
    url: "https://crowncounsel.com",
    siteName: "Crown Counsel & Co.",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Crown Counsel & Co. - Global Wealth & Investment Advisory",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Crown Counsel & Co. - Global Wealth & Investment Advisory",
    description: "Premier global wealth and investment advisory firm specializing in alternative investment strategies for sophisticated investors and family offices.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
    yandex: "your-yandex-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <title>Crown Counsel & Co. - Global Wealth & Investment Advisory</title>
        <meta name="description" content="Premier global wealth and investment advisory firm specializing in alternative investment strategies for sophisticated investors and family offices. Build wealth beyond markets with institutional-grade opportunities." />
        <meta name="keywords" content="wealth advisory, investment management, alternative investments, real estate private equity, precious metals, family office, sophisticated investors, global wealth management, capital preservation, generational wealth, institutional investments, Crown Counsel & Co." />
        <meta name="author" content="Crown Counsel & Co." />
        <meta name="creator" content="Crown Counsel & Co." />
        <meta name="publisher" content="Crown Counsel & Co." />
        <meta name="robots" content="index, follow" />
        <meta name="googlebot" content="index, follow, max-video-preview:-1, max-image-preview:large, max-snippet:-1" />
        <link rel="canonical" href="https://crowncounsel.com" />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://crowncounsel.com" />
        <meta property="og:title" content="Crown Counsel & Co. - Global Wealth & Investment Advisory" />
        <meta property="og:description" content="Premier global wealth and investment advisory firm specializing in alternative investment strategies for sophisticated investors and family offices. Build wealth beyond markets with institutional-grade opportunities." />
        <meta property="og:site_name" content="Crown Counsel & Co." />
        <meta property="og:locale" content="en_US" />
        <meta property="og:image" content="/og-image.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Crown Counsel & Co. - Global Wealth & Investment Advisory" />
        
        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://crowncounsel.com" />
        <meta property="twitter:title" content="Crown Counsel & Co. - Global Wealth & Investment Advisory" />
        <meta property="twitter:description" content="Premier global wealth and investment advisory firm specializing in alternative investment strategies for sophisticated investors and family offices." />
        <meta property="twitter:image" content="/og-image.jpg" />
        
        {/* Additional SEO */}
        <meta name="theme-color" content="#0a3d2e" />
        <meta name="msapplication-TileColor" content="#0a3d2e" />
        <meta name="application-name" content="Crown Counsel & Co." />
        <meta name="apple-mobile-web-app-title" content="Crown Counsel & Co." />
        <meta name="format-detection" content="telephone=no" />
        <meta name="format-detection" content="email=no" />
        <meta name="format-detection" content="address=no" />
        
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FinancialService",
              "name": "Crown Counsel & Co.",
              "description": "Premier global wealth and investment advisory firm specializing in alternative investment strategies for sophisticated investors and family offices.",
              "url": "https://crowncounsel.com",
              "logo": "https://crowncounsel.com/logo.png",
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+1 (555) 500-0200",
                "contactType": "customer service",
                "email": "contact@crowncounsel.com"
              },
              "address": {
                "@type": "PostalAddress",
                "addressCountry": "US"
              },
              "sameAs": [
                "https://linkedin.com/company/crown-counsel-co",
                "https://twitter.com/crowncounselco"
              ],
              "serviceType": "Wealth Management",
              "areaServed": "Worldwide",
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Investment Services",
                "itemListElement": [
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Real Estate Private Equity",
                      "description": "Institutional-grade real estate opportunities across global markets"
                    }
                  },
                  {
                    "@type": "Offer", 
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Precious Metals",
                      "description": "Strategic allocation into precious metals to hedge inflation"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service", 
                      "name": "Alternative Investment Strategies",
                      "description": "Curated opportunities across private markets and real assets"
                    }
                  }
                ]
              }
            })
          }}
        />
      </head>
      <body
        className={`${inter.variable} ${playfair.variable} ${cormorant.variable} ${lato.variable} font-sans antialiased`}
      >
        <TooltipProvider>{children}</TooltipProvider>
      </body>
    </html>
  );
}
