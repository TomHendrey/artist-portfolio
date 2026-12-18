import { notFound } from "next/navigation";
import { getArtworkBySlug } from "@/data/artworks";
import ArtworkClient from "@/components/ArtworkClient";
import type { Metadata } from "next";
import { artworkJsonLd } from "@/lib/structuredData";

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const { slug } = await params;
    const artwork = getArtworkBySlug(slug);

    if (!artwork) {
        return { title: "Work Not Found" };
    }

    const description =
        artwork.description ||
        `${artwork.title} (${artwork.year}) — ${artwork.medium}, ${artwork.dimensions}. By Hendrey Kendall White.`;

    return {
        title: `${artwork.title} (${artwork.year})`,
        description,
        alternates: { canonical: `/works/${artwork.slug}` },
        openGraph: {
            title: `${artwork.title} — Hendrey Kendall White`,
            description,
            url: `https://www.hendreykendallwhite.com/works/${artwork.slug}`,
            images: artwork.images?.main
                ? [
                      {
                          url: `https://res.cloudinary.com/dutoeewfl/image/upload/w_1200,h_630,c_pad,b_auto,q_auto,f_jpg/${artwork.images.main}`,
                          width: 1200,
                          height: 630,
                          alt: artwork.alt,
                      },
                  ]
                : undefined,
        },
    };
}

export default async function ArtworkDetail({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const artwork = getArtworkBySlug(slug);

    if (!artwork) {
        notFound();
    }

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(artworkJsonLd(artwork)) }}
            />
            <ArtworkClient artwork={artwork} />
        </>
    );
}
