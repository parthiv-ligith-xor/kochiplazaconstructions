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
    title: "Swimming Pool Construction in Kochi | KochiPlaza",
    description: "KochiPlaza Constructions designs and builds residential and commercial pools, including pool finishes, vinyl liners, filtration equipment, and project handover.",
    openGraph: {
        title: "Swimming Pool Construction in Kochi | KochiPlaza",
        description: "Residential and commercial pool design and construction, with finishes, liners, and filtration equipment.",
        type: "website",
        locale: "en_IN",
        siteName: "KochiPlaza Constructions",
        url: `${SITE_URL}/pool-construction`,
        images: [{ url: "/assets/images/f1.png", width: 1200, height: 630, alt: "Swimming pool design" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "Swimming Pool Construction in Kochi | KochiPlaza",
        description: "Residential and commercial swimming pool design and construction in Kochi.",
        images: ["/assets/images/f1.png"],
    },
    alternates: {
        canonical: "/pool-construction",
    },
};

// JSON-LD Schema
const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Swimming Pool Construction",
    "url": `${SITE_URL}/pool-construction`,
    "@id": `${SITE_URL}/pool-construction#service`,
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
    "description": "Comprehensive swimming pool construction, renovation, and maintenance services across Kerala."
};

export default function PoolPage() {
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
