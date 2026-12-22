import React from "react";
import Hero from "./components/Hero";
import Description from "./components/Description";
import Content from "./components/Content";
import Footer from "../components/Footer/Footer";
import Marquee from "../components/Marquee/Marquee";
import Nav from "../components/Nav/Nav";
import { SITE_URL } from "../../lib/site";

// Metadata for SEO
export const metadata = {
    title: "Home Renovation in Kochi | KochiPlaza Constructions",
    description: "Explore home remodeling and renovation services in Kochi, including kitchen, bathroom, and whole-home updates by KochiPlaza Constructions.",
    openGraph: {
        title: "Home Renovation in Kochi | KochiPlaza Constructions",
        description: "Home remodeling and renovation in Kochi, including kitchen, bathroom, and whole-home updates.",
        type: "website",
        locale: "en_IN",
        siteName: "KochiPlaza Constructions",
        url: `${SITE_URL}/remodeling-renovation`,
        images: [{ url: "/assets/images/i1.jpg", width: 1200, height: 630, alt: "Renovated home interior" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "Home Renovation in Kochi | KochiPlaza Constructions",
        description: "Home remodeling and renovation services in Kochi.",
        images: ["/assets/images/i1.jpg"],
    },
    alternates: {
        canonical: "/remodeling-renovation",
    },
};

// JSON-LD Schema
const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Remodeling and Renovation",
    "url": `${SITE_URL}/remodeling-renovation`,
    "@id": `${SITE_URL}/remodeling-renovation#service`,
    "provider": {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        "name": "KochiPlaza Constructions",
        "url": SITE_URL,
        "logo": `${SITE_URL}/assets/images/logo.png`,
        "telephone": "+919895169005"
    },
    "areaServed": {
        "@type": "State",
        "name": "Kerala"
    },
    "description": "Professional home remodeling and renovation services including kitchen, bathroom, and structural updates across Kerala."
};

export default function RemodelingPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <main>
                <Nav />
                <Hero />
                <Marquee />
                <Description />
                <Content />
                <Footer />
            </main>
        </>
    );
}
