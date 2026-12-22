import "./globals.scss";
import ClientLayout from "./ClientLayout";
import { SITE_URL } from "../lib/site";

const description =
  "KochiPlaza Constructions offers house construction, commercial construction, turnkey projects, renovation, interior design, and swimming pool construction across Kochi and Kerala.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Construction Company in Kochi | KochiPlaza Constructions",
  description,
  authors: [{ name: "KochiPlaza Constructions" }],
  alternates: {
    canonical: "/",
  },
  robots:
    process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production"
      ? { index: false, follow: false }
      : { index: true, follow: true },
  openGraph: {
    title: "Construction Company in Kochi | KochiPlaza Constructions",
    description,
    type: "website",
    url: `${SITE_URL}/`,
    locale: "en_IN",
    siteName: "KochiPlaza Constructions",
    images: [{ url: "/assets/images/logo.png", alt: "KochiPlaza Constructions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Construction Company in Kochi | KochiPlaza Constructions",
    description,
    images: ["/assets/images/logo.png"],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "KochiPlaza Constructions",
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/assets/images/logo.png`,
    telephone: "+919895169005",
    email: "ligith@gmail.com",
    description:
      "Construction, renovation, interior design, and swimming pool services in Kochi and Kerala.",
    areaServed: {
      "@type": "State",
      name: "Kerala",
    },
    sameAs: [
      "https://www.facebook.com/kochiplazaconstructions",
      "https://www.instagram.com/kochiplazaconstructions",
    ],
  };

  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
