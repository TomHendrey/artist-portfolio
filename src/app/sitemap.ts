import type { MetadataRoute } from "next";
import { artworks } from "@/data/artworks";

const BASE_URL = "https://www.hendreykendallwhite.com";
const CLOUDINARY_BASE = "https://res.cloudinary.com/dutoeewfl/image/upload";

// Matches the transform string in src/lib/cloudinaryLoader.ts on purpose, so the
// URL declared here is one Google has already fetched while crawling the page.
// A different variant would mean two versions of the same painting competing.
function sitemapImage(publicId: string) {
    return `${CLOUDINARY_BASE}/w_1600,c_limit,q_90,f_auto/${publicId}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
    const staticPages: MetadataRoute.Sitemap = [
        { url: BASE_URL, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
        {
            url: `${BASE_URL}/works`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.9,
        },
        {
            url: `${BASE_URL}/about`,
            lastModified: new Date(),
            changeFrequency: "yearly",
            priority: 0.8,
        },
        {
            url: `${BASE_URL}/contact`,
            lastModified: new Date(),
            changeFrequency: "yearly",
            priority: 0.7,
        },
    ];

    const artworkPages: MetadataRoute.Sitemap = artworks.map((artwork) => ({
        url: `${BASE_URL}/works/${artwork.slug}`,
        lastModified: new Date(),
        changeFrequency: "yearly",
        priority: 0.8,
        images: artwork.images?.main ? [sitemapImage(artwork.images.main)] : undefined,
    }));

    return [...staticPages, ...artworkPages];
}
