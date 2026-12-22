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
    title: "Building Construction in Kochi | KochiPlaza Constructions",
    description: "KochiPlaza Constructions provides commercial building construction in Kochi, from structural planning to project completion.",
    openGraph: {
        title: "Building Construction in Kochi | KochiPlaza Constructions",
        description: "Commercial building construction in Kochi, from structural planning to completion.",
        type: "website",
        locale: "en_IN",
        siteName: "KochiPlaza Constructions",
        url: `${SITE_URL}/building-construction`,
        images: [{ url: "/assets/images/building2.png", width: 1200, height: 630, alt: "Building construction" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "Building Construction in Kochi | KochiPlaza Constructions",
        description: "Commercial building construction in Kochi, from planning to completion.",
        images: ["/assets/images/building2.png"],
    },
    alternates: {
        canonical: "/building-construction",
    },
};

// JSON-LD Schema
const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Building Construction",
    "url": `${SITE_URL}/building-construction`,
    "@id": `${SITE_URL}/building-construction#service`,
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
    "description": "Comprehensive building construction services ranging from commercial complexes to large-scale infrastructure across all districts of Kerala."
};

export default function BuildingConstructionPage() {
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
