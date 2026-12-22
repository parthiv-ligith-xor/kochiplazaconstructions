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
    title: "House Construction in Kochi | KochiPlaza Constructions",
    description: "Plan your residential project with KochiPlaza Constructions. Explore house construction services, from early planning through structural work and finishing.",
    openGraph: {
        title: "House Construction in Kochi | KochiPlaza Constructions",
        description: "Residential construction services in Kochi, including planning, structural construction, and finishing.",
        type: "website",
        locale: "en_IN",
        siteName: "KochiPlaza Constructions",
        url: `${SITE_URL}/house-construction`,
        images: [{ url: "/assets/images/creation_2344042398.png", width: 1200, height: 630, alt: "Residential construction project" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "House Construction in Kochi | KochiPlaza Constructions",
        description: "Residential construction services in Kochi.",
        images: ["/assets/images/creation_2344042398.png"],
    },
    alternates: {
        canonical: "/house-construction",
    },
};

// JSON-LD Schema
const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "House Construction",
    "url": `${SITE_URL}/house-construction`,
    "@id": `${SITE_URL}/house-construction#service`,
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
    "description": "Comprehensive house construction services ranging from luxury villas to affordable homes across all districts of Kerala."
};

export default function HouseConstructionPage() {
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
