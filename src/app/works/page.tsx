"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { artworks } from "@/data/artworks";
import { getCloudinaryUrl } from "@/lib/cloudinary";

export default function Portfolio() {
    const [selectedArtwork, setSelectedArtwork] = useState<number | null>(null);
    const [filter] = useState<string>("all");

    // Generate filters from artwork data

    const filteredArtworks = artworks.filter((artwork) => {
        if (filter === "all") return true;
        return (
            artwork.year === filter ||
            artwork.category === filter ||
            artwork.medium.toLowerCase().includes(filter.toLowerCase())
        );
    });

    const closeLightbox = () => {
        setSelectedArtwork(null);
        document.body.style.overflow = "unset";
    };

    const navigateLightbox = (direction: "prev" | "next") => {
        if (selectedArtwork === null) return;

        const currentIndex = filteredArtworks.findIndex((art) => art.id === selectedArtwork);
        let newIndex;

        if (direction === "prev") {
            newIndex = currentIndex > 0 ? currentIndex - 1 : filteredArtworks.length - 1;
        } else {
            newIndex = currentIndex < filteredArtworks.length - 1 ? currentIndex + 1 : 0;
        }

        setSelectedArtwork(filteredArtworks[newIndex].id);
    };

    const selectedArt = selectedArtwork ? artworks.find((art) => art.id === selectedArtwork) : null;

    return (
        <div className="min-h-screen bg-white pt-16">
            {/* Simplified Header */}
            <div className="px-4 py-12">
                <div className="mx-auto max-w-[1400px] text-left">
                    <h1 className="mb-4 ml-4 text-2xl font-light text-neutral-800 md:text-3xl">
                        Surfaces
                    </h1>
                    <p
                        className="ml-4 max-w-2xl text-sm text-neutral-600"
                        style={{ fontFamily: "Courier New, monospace" }}
                    >
                        Studies from the surface of Mars
                    </p>
                </div>
            </div>

            {/* Gallery Grid with Increased Row Spacing */}
            <div className="mx-auto max-w-[1400px] px-4 py-4 pb-32">
                <div className="grid grid-cols-1 gap-x-8 gap-y-30 md:grid-cols-2 md:gap-y-46 lg:grid-cols-3">
                    {filteredArtworks.map((artwork) => (
                        <div key={artwork.id} className="group">
                            {/* Link to individual artwork page */}
                            <Link href={`/works/${artwork.slug}`} className="block">
                                <div className="relative mb-4 aspect-[4/5] overflow-hidden bg-neutral-100">
                                    <Image
                                        src={getCloudinaryUrl(artwork.images.main, "medium")}
                                        alt={artwork.title}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-[1.0]"
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                        priority={artwork.id <= 3}
                                    />
                                    <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/3" />
                                </div>
                            </Link>

                            <div className="mt-6 space-y-1 pb-22 md:pb-0">
                                <Link href={`/works/${artwork.slug}`}>
                                    <h3 className="pb-2 text-base font-light text-neutral-800 transition-colors hover:text-neutral-600">
                                        {artwork.title}
                                    </h3>
                                </Link>
                                <p
                                    className="text-sm text-neutral-600"
                                    style={{ fontFamily: "Courier New, monospace" }}
                                >
                                    {artwork.medium}
                                </p>

                                <p
                                    className="text-sm text-neutral-500"
                                    style={{ fontFamily: "Courier New, monospace" }}
                                >
                                    {artwork.dimensions}
                                </p>
                                <p
                                    className="text-sm text-neutral-600"
                                    style={{ fontFamily: "Courier New, monospace" }}
                                >
                                    {artwork.year}{" "}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Lightbox */}
            {selectedArtwork && selectedArt && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-white p-4">
                    <button
                        onClick={closeLightbox}
                        className="absolute top-4 right-8 z-10 text-neutral-400 hover:text-neutral-800"
                        aria-label="Close"
                    >
                        <X size={40} strokeWidth={1} />
                    </button>

                    <button
                        onClick={() => navigateLightbox("prev")}
                        className="absolute top-1/2 left-6 z-10 -translate-y-1/2 text-neutral-400 transition-colors hover:text-neutral-800"
                        aria-label="Previous"
                    >
                        <ChevronLeft size={40} strokeWidth={1} />
                    </button>

                    <button
                        onClick={() => navigateLightbox("next")}
                        className="absolute top-1/2 right-6 z-10 -translate-y-1/2 text-neutral-400 transition-colors hover:text-neutral-800"
                        aria-label="Next"
                    >
                        <ChevronRight size={40} strokeWidth={1} />
                    </button>

                    <div className="flex w-full max-w-7xl flex-col items-center gap-8 lg:flex-row">
                        {/* Image container */}
                        <div className="relative flex max-h-[90vh] flex-1 items-center justify-center">
                            <Image
                                src={getCloudinaryUrl(selectedArt.images.main, "large")}
                                alt={selectedArt.title}
                                width={1200}
                                height={1500}
                                className="h-auto max-h-[90vh] w-auto max-w-full object-contain"
                            />
                        </div>

                        {/* Details sidebar */}
                        <div className="space-y-4 lg:w-80">
                            <h2
                                className="text-2xl font-light text-neutral-800"
                                style={{
                                    fontFamily:
                                        "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
                                }}
                            >
                                {selectedArt.title}
                            </h2>
                            <div style={{ fontFamily: "Courier New, monospace" }}>
                                <p className="text-neutral-600">{selectedArt.year}</p>
                                <p className="text-neutral-600">{selectedArt.medium}</p>
                                <p className="text-neutral-600">{selectedArt.dimensions}</p>
                            </div>

                            <Link
                                href={`/works/${selectedArt.slug}`}
                                className="mt-4 inline-block border-b border-neutral-800 text-sm text-neutral-800 hover:text-neutral-600"
                                style={{ fontFamily: "Courier New, monospace" }}
                                onClick={closeLightbox}
                            >
                                View Full Details
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
