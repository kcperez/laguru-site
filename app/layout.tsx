import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { SITE_URL, artistJsonLd } from "@/lib/artist";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
});

const DESCRIPTION =
  "La Guru is a Colombian Latin hip-hop and R&B artist based in Miami. Listen to the new album Agítese Bien Antes de Usar, watch the documentary and find shows.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "La Guru | Colombian Latin Hip-Hop & R&B Artist in Miami",
    template: "%s | La Guru",
  },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "La Guru",
    title: "La Guru | Colombian Latin Hip-Hop & R&B Artist",
    description: DESCRIPTION,
    images: ["/images/laguru-crouch-new.jpg"],
    locale: "en_US",
    alternateLocale: ["es_CO"],
  },
  twitter: {
    card: "summary_large_image",
    site: "@lagurudelsabor",
    title: "La Guru | Colombian Latin Hip-Hop & R&B Artist",
    description: DESCRIPTION,
    images: ["/images/laguru-crouch-new.jpg"],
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=UnifrakturCook:wght@700&family=Permanent+Marker&family=Rock+Salt&family=Rubik+Spray+Paint&family=Bungee+Shade&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={`${outfit.variable} font-body antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(artistJsonLd()) }}
        />
        {children}
      </body>
    </html>
  );
}
