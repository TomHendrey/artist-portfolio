import type { MetadataRoute } from "next";
import { artworks } from "@/data/artworks";

const BASE_URL = "https://www.hendreykendallwhite.com";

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
    }));

    return [...staticPages, ...artworkPages];
}
