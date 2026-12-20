import type { Artwork } from "@/data/artworks";

const BASE_URL = "https://www.hendreykendallwhite.com";
const CLOUDINARY_BASE = "https://res.cloudinary.com/dutoeewfl/image/upload";

const STUDIO_ID = `${BASE_URL}/#organization`;

const STUDIO = {
    "@type": "Organization",
    "@id": STUDIO_ID,
    name: "Hendrey Kendall White",
    alternateName: "HKW",
    url: BASE_URL,
};

export function organizationJsonLd() {
    return {
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": STUDIO_ID,
        name: "Hendrey Kendall White",
        alternateName: "HKW",
        url: BASE_URL,
        foundingDate: "2019",
        description:
            "Hendrey Kendall White is a London studio founded by Thomas Hendrey and Kendall White, blending digital processes and traditional painting techniques.",
        address: {
            "@type": "PostalAddress",
            addressLocality: "London",
            addressCountry: "GB",
        },
        member: [
            { "@type": "Person", name: "Thomas Hendrey" },
            { "@type": "Person", name: "Kendall White" },
        ],
        sameAs: ["https://www.instagram.com/hendreykendallwhite/"],
    };
}

// "120 × 160 cm" -> { width: 120, height: 160 }
// Tolerates a missing space before the unit, and the × is U+00D7, not a letter x.
function parseDimensions(dimensions: string) {
    const match = dimensions.match(/([\d.]+)\s*×\s*([\d.]+)/);
    if (!match) return null;
    return { width: Number(match[1]), height: Number(match[2]) };
}

function quantity(value: number) {
    // CMT is the UN/CEFACT code for centimetre, which is what schema.org expects.
    return { "@type": "QuantitativeValue", value, unitCode: "CMT" };
}

export function artworkJsonLd(artwork: Artwork) {
    const size = parseDimensions(artwork.dimensions);

    return {
        "@context": "https://schema.org",
        "@type": "VisualArtwork",
        name: artwork.title,
        url: `${BASE_URL}/works/${artwork.slug}`,
        description: artwork.description,
        image: `${CLOUDINARY_BASE}/w_1600,c_limit,q_90,f_auto/${artwork.images.main}`,
        artform: "Painting",
        artMedium: artwork.medium,
        artworkSurface: "Wood",
        dateCreated: artwork.year,
        ...(size && { width: quantity(size.width), height: quantity(size.height) }),
        creator: STUDIO,
        isPartOf: {
            "@type": "CreativeWorkSeries",
            name: "Surfaces",
            url: `${BASE_URL}/works`,
        },
    };
}
