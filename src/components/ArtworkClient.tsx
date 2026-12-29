"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useCallback, useRef } from "react";
import { ArrowLeft, X, ChevronLeft, ChevronRight } from "lucide-react";
import { Artwork } from "@/data/artworks";
import { getCloudinaryUrl } from "@/lib/cloudinary";
import { artworks } from "@/data/artworks";
import { useRouter } from "next/navigation";

interface ArtworkClientProps {
    artwork: Artwork;
}

export default function ArtworkClient({ artwork }: ArtworkClientProps) {
    // ============================================
    // STATE MANAGEMENT
    // ============================================
    const [selectedImageIndex, setSelectedImageIndex] = useState(0);
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [zoomLevel, setZoomLevel] = useState(1);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [isImageTransitioning, setIsImageTransitioning] = useState(false);
    const [isEnteringFullscreen, setIsEnteringFullscreen] = useState(false); // Prevent resize handler during fullscreen transition

    // Progressive loading state (for main composite only)
    const [mediumResLoaded, setMediumResLoaded] = useState(false);
    const [ultraResLoaded, setUltraResLoaded] = useState(false);
    const [isLoadingHighRes, setIsLoadingHighRes] = useState(false);

    // Stores the fit zoom level for detail images
    const [fitZoomLevel, setFitZoomLevel] = useState(1);

    // Ref to track the scrollable lightbox container for maintaining zoom position
    const lightboxScrollRef = useRef<HTMLDivElement>(null);

    // Tracks images already requested, so hovering repeatedly doesn't refetch.
    const prefetched = useRef<Set<string>>(new Set());

    // ============================================
    // ZOOM CONFIGURATION - EASY TO ADJUST
    // ============================================
    const ZOOM_CONFIG = {
        // Main composite zoom levels (fixed values)
        MAIN_FULLSCREEN: 0.65,
        MAIN_NORMAL: 0.65,

        // Detail image zoom levels
        DETAIL_FULLSCREEN: 0.68, // Fixed: fills fullscreen perfectly
        DETAIL_NORMAL_PERCENTAGE: 0.9, // Percentage: 85% of screen height (responsive!)
        DETAIL_ZOOMED: 1.2, // Fixed: 120% clicked zoom

        // Max zoom level (fallback if artwork doesn't specify)
        MAIN_DEFAULT_MAX_ZOOM: 2.0,
    };

    const MAIN_ZOOM_LEVELS = [0.65, 1.0, 1.5, 2.0, 4.0, 6.0, 8.0];

    // Get max zoom for this artwork (use artwork's maxZoom or fallback to default)
    const maxZoom = artwork.maxZoom || ZOOM_CONFIG.MAIN_DEFAULT_MAX_ZOOM;

    // Filter zoom levels to only include those up to maxZoom
    const availableZoomLevels = MAIN_ZOOM_LEVELS.filter((level) => level <= maxZoom);

    // Helper function: Calculate responsive zoom for detail images in normal lightbox
    const calculateDetailNormalZoom = useCallback(() => {
        const viewportHeight = window.innerHeight;
        const baseHeight = 1500;

        // Calculate zoom that would fit perfectly
        const perfectFitZoom = viewportHeight / baseHeight;

        // Apply percentage to add padding
        return perfectFitZoom * ZOOM_CONFIG.DETAIL_NORMAL_PERCENTAGE;
    }, [ZOOM_CONFIG.DETAIL_NORMAL_PERCENTAGE]);

    // ============================================
    // CLEANUP ON UNMOUNT
    // ============================================
    useEffect(() => {
        return () => {
            document.body.style.overflow = "unset";
        };
    }, []);

    useEffect(() => {
        const handleBeforeUnload = () => {
            document.body.style.overflow = "unset";
        };

        window.addEventListener("beforeunload", handleBeforeUnload);

        return () => {
            window.removeEventListener("beforeunload", handleBeforeUnload);
            document.body.style.overflow = "unset";
        };
    }, []);

    // ============================================
    // PROGRESSIVE LOADING (Main Composite Only)
    // ============================================
    useEffect(() => {
        if (lightboxOpen && artwork.images.highRes) {
            console.log("🚀 Starting progressive loading for", artwork.title);
            setIsLoadingHighRes(true);
            setMediumResLoaded(false);
            setUltraResLoaded(false);

            if (artwork.images.highRes.medium) {
                preloadImage(artwork.images.highRes.medium, "Medium (18MB)")
                    .then(() => {
                        setMediumResLoaded(true);

                        if (artwork.images.highRes?.ultra) {
                            setTimeout(() => {
                                preloadImage(artwork.images.highRes!.ultra!, "Ultra (46MB)")
                                    .then(() => {
                                        setUltraResLoaded(true);
                                        setIsLoadingHighRes(false);
                                    })
                                    .catch((error) => {
                                        console.error("Ultra res load failed:", error);
                                        setIsLoadingHighRes(false);
                                    });
                            }, 500);
                        }
                    })
                    .catch((error) => {
                        console.error("Medium res load failed:", error);
                    });
            }
        }

        if (!lightboxOpen) {
            setMediumResLoaded(false);
            setUltraResLoaded(false);
            setIsLoadingHighRes(false);
        }
    }, [lightboxOpen, artwork.images.highRes, artwork.title]);

    // Load ultra quality when user zooms in past 2.5x
    useEffect(() => {
        if (
            lightboxOpen &&
            zoomLevel >= 2.5 &&
            artwork.images.highRes?.ultra &&
            !ultraResLoaded &&
            !isLoadingHighRes
        ) {
            console.log("🔍 High zoom detected, prioritizing ultra quality load");
            setIsLoadingHighRes(true);

            preloadImage(artwork.images.highRes.ultra, "Ultra (46MB)")
                .then(() => {
                    setUltraResLoaded(true);
                    setIsLoadingHighRes(false);
                })
                .catch((error) => {
                    console.error("Ultra res load failed:", error);
                    setIsLoadingHighRes(false);
                });
        }
    }, [zoomLevel, lightboxOpen, ultraResLoaded, isLoadingHighRes, artwork.images.highRes]);

    // ============================================
    // HANDLE ESC KEY - exits fullscreen but keeps lightbox open
    // ============================================
    useEffect(() => {
        const handleFullscreenChange = () => {
            if (!document.fullscreenElement) {
                setIsFullscreen(false);
            }
        };

        document.addEventListener("fullscreenchange", handleFullscreenChange);

        return () => {
            document.removeEventListener("fullscreenchange", handleFullscreenChange);
        };
    }, []);

    // ============================================
    // HANDLE WINDOW RESIZE - recalculate detail zoom in non-fullscreen
    // ============================================
    useEffect(() => {
        // Block resize handler during fullscreen transitions
        if (!lightboxOpen || isFullscreen || isEnteringFullscreen) return;

        const handleResize = () => {
            const detailStartIndex = 1 + (artwork.images.croppedAlts?.length || 0);
            const isDetailImage = selectedImageIndex >= detailStartIndex;

            if (isDetailImage) {
                // Recalculate responsive zoom for detail images
                const newZoom = calculateDetailNormalZoom();
                setFitZoomLevel(newZoom);

                // Only update zoom if we're at the "fit" level (not zoomed in to 120%)
                const isAtFit = Math.abs(zoomLevel - fitZoomLevel) < 0.05;
                if (isAtFit) {
                    setZoomLevel(newZoom);
                }
            }
            // Main composite stays at fixed 0.65, no recalculation needed
        };

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, [
        lightboxOpen,
        isFullscreen,
        isEnteringFullscreen,
        selectedImageIndex,
        zoomLevel,
        fitZoomLevel,
        artwork.images.croppedAlts?.length,
        calculateDetailNormalZoom,
    ]);

    // ============================================
    // LIGHTBOX FUNCTIONS
    // ============================================

    const openLightbox = (index: number) => {
        setSelectedImageIndex(index);
        setLightboxOpen(true);
        setIsEnteringFullscreen(true); // Block resize handler during transition
        document.body.style.overflow = "hidden";
        document.body.style.backgroundColor = "#e9e9e9";

        const detailStartIndex = 1 + (artwork.images.croppedAlts?.length || 0);
        const isDetailImage = index >= detailStartIndex;

        // Set fullscreen zoom immediately (before any rendering)
        // This prevents flash of non-fullscreen zoom
        if (isDetailImage) {
            setFitZoomLevel(ZOOM_CONFIG.DETAIL_FULLSCREEN);
            setZoomLevel(ZOOM_CONFIG.DETAIL_FULLSCREEN);
        } else {
            setZoomLevel(ZOOM_CONFIG.MAIN_FULLSCREEN);
        }

        // Enter fullscreen after brief delay
        setTimeout(() => {
            if (document.documentElement.requestFullscreen) {
                document.documentElement
                    .requestFullscreen()
                    .then(() => {
                        setIsFullscreen(true);
                        setIsEnteringFullscreen(false); // Transition complete, allow resize handler
                        // Zoom already set correctly above
                    })
                    .catch((err) => {
                        console.log("Fullscreen request failed:", err);
                        setIsEnteringFullscreen(false); // Clear flag even if fullscreen fails
                    });
            } else {
                setIsEnteringFullscreen(false); // No fullscreen support, clear flag
            }
        }, 100);
    };

    const closeLightbox = () => {
        if (document.fullscreenElement) {
            document.exitFullscreen();
        }

        setLightboxOpen(false);
        setIsFullscreen(false);
        document.body.style.overflow = "unset";
        document.body.style.backgroundColor = "";
    };

    const toggleFullscreen = () => {
        const detailStartIndex = 1 + (artwork.images.croppedAlts?.length || 0);
        const isDetailImage = selectedImageIndex >= detailStartIndex;

        if (!document.fullscreenElement) {
            // Enter fullscreen
            setIsEnteringFullscreen(true); // Block resize handler during transition
            document.documentElement
                .requestFullscreen()
                .then(() => {
                    setIsFullscreen(true);
                    setIsEnteringFullscreen(false); // Transition complete

                    if (isDetailImage) {
                        setFitZoomLevel(ZOOM_CONFIG.DETAIL_FULLSCREEN);
                        setZoomLevel(ZOOM_CONFIG.DETAIL_FULLSCREEN);
                    } else {
                        setZoomLevel(ZOOM_CONFIG.MAIN_FULLSCREEN);
                    }
                })
                .catch((err) => {
                    console.log("Fullscreen failed:", err);
                    setIsEnteringFullscreen(false); // Clear flag even if fullscreen fails
                });
        } else {
            // Exit fullscreen
            document.exitFullscreen().then(() => {
                setIsFullscreen(false);

                if (isDetailImage) {
                    const detailZoom = calculateDetailNormalZoom();
                    setFitZoomLevel(detailZoom);
                    setZoomLevel(detailZoom);
                } else {
                    setZoomLevel(ZOOM_CONFIG.MAIN_NORMAL);
                }
            });
        }
    };

    // ============================================
    // IMAGE NAVIGATION
    // ============================================

    const navigateLightboxImage = (direction: "prev" | "next") => {
        const totalImages = allImages.length;

        if (direction === "prev") {
            const newIndex = selectedImageIndex > 0 ? selectedImageIndex - 1 : totalImages - 1;
            handleImageChange(newIndex, true);
        } else {
            const newIndex = selectedImageIndex < totalImages - 1 ? selectedImageIndex + 1 : 0;
            handleImageChange(newIndex, true);
        }
    };

    const FADE_MS = 300;

    const handleImageChange = (index: number, resetZoom: boolean = false) => {
        if (index === selectedImageIndex) return;

        const fadeStartedAt = Date.now();
        setIsImageTransitioning(true);

        const applyZoom = () => {
            if (!resetZoom) return;
            const detailStartIndex = 1 + (artwork.images.croppedAlts?.length || 0);
            const isDetailImage = index >= detailStartIndex;
            const currentlyFullscreen = document.fullscreenElement !== null;

            if (isDetailImage) {
                const targetZoom = currentlyFullscreen
                    ? ZOOM_CONFIG.DETAIL_FULLSCREEN
                    : calculateDetailNormalZoom();
                setFitZoomLevel(targetZoom);
                setZoomLevel(targetZoom);
            } else {
                setZoomLevel(
                    currentlyFullscreen ? ZOOM_CONFIG.MAIN_FULLSCREEN : ZOOM_CONFIG.MAIN_NORMAL,
                );
            }
        };

        // Swap only once the fade-out has finished, however fast the image arrived.
        const commit = () => {
            const remaining = Math.max(0, FADE_MS - (Date.now() - fadeStartedAt));
            setTimeout(() => {
                setSelectedImageIndex(index);
                applyZoom();
                setIsImageTransitioning(false);
            }, remaining);
        };

        const img = document.createElement("img");
        img.src = getCloudinaryUrl(allImages[index], "large");

        // decode() resolves when the image can be painted without flicker;
        // onload only promises the bytes have arrived.
        if (typeof img.decode === "function") {
            img.decode().then(commit).catch(commit);
        } else {
            img.onload = commit;
            img.onerror = commit;
        }
    };

    const prefetchImage = (index: number) => {
        const target = allImages[index];
        if (!target) return;
        const url = getCloudinaryUrl(target, "large");
        if (prefetched.current.has(url)) return;
        prefetched.current.add(url);
        const img = document.createElement("img");
        img.src = url;
    };

    const handleThumbnailClick = (index: number) => {
        handleImageChange(index, true);
    };

    // ============================================
    // ZOOM CONTROLS
    // ============================================

    const handleImageClick = () => {
        const detailStartIndex = 1 + (artwork.images.croppedAlts?.length || 0);
        const isDetailImage = selectedImageIndex >= detailStartIndex;

        if (isDetailImage) {
            const currentlyFullscreen = document.fullscreenElement !== null;
            const fitZoom = currentlyFullscreen
                ? ZOOM_CONFIG.DETAIL_FULLSCREEN
                : calculateDetailNormalZoom();
            const isAtFit = Math.abs(zoomLevel - fitZoom) < 0.05;

            if (isAtFit) {
                setZoomLevel(ZOOM_CONFIG.DETAIL_ZOOMED);
            } else {
                setZoomLevel(fitZoom);
            }
        }
    };

    const zoomIn = () => {
        const detailStartIndex = 1 + (artwork.images.croppedAlts?.length || 0);
        const isDetailImage = selectedImageIndex >= detailStartIndex;

        if (isDetailImage) {
            const currentlyFullscreen = document.fullscreenElement !== null;
            const fitZoom = currentlyFullscreen
                ? ZOOM_CONFIG.DETAIL_FULLSCREEN
                : calculateDetailNormalZoom();
            if (Math.abs(zoomLevel - fitZoom) < 0.05) {
                setZoomLevel(ZOOM_CONFIG.DETAIL_ZOOMED);
            }
        } else {
            // Check if already at max zoom
            const isAtMaxZoom = zoomLevel >= maxZoom;
            if (isAtMaxZoom) return; // Don't zoom further

            // Main composite - maintain scroll position
            const container = lightboxScrollRef.current;
            let scrollPercentX = 0.5; // Default to center
            let scrollPercentY = 0.5;

            if (container) {
                // Calculate current scroll position as percentage
                scrollPercentX =
                    (container.scrollLeft + container.clientWidth / 2) / container.scrollWidth;
                scrollPercentY =
                    (container.scrollTop + container.clientHeight / 2) / container.scrollHeight;
            }

            const currentIndex = availableZoomLevels.findIndex((level) => level >= zoomLevel);
            const nextIndex = Math.min(currentIndex + 1, availableZoomLevels.length - 1);
            const newZoom = availableZoomLevels[nextIndex];

            setZoomLevel(newZoom);

            // Wait for render, then restore scroll position
            setTimeout(() => {
                if (container) {
                    const newScrollLeft =
                        scrollPercentX * container.scrollWidth - container.clientWidth / 2;
                    const newScrollTop =
                        scrollPercentY * container.scrollHeight - container.clientHeight / 2;
                    container.scrollLeft = newScrollLeft;
                    container.scrollTop = newScrollTop;
                }
            }, 0);
        }
    };

    const zoomOut = () => {
        const detailStartIndex = 1 + (artwork.images.croppedAlts?.length || 0);
        const isDetailImage = selectedImageIndex >= detailStartIndex;

        if (isDetailImage) {
            const currentlyFullscreen = document.fullscreenElement !== null;
            const fitZoom = currentlyFullscreen
                ? ZOOM_CONFIG.DETAIL_FULLSCREEN
                : calculateDetailNormalZoom();
            if (Math.abs(zoomLevel - ZOOM_CONFIG.DETAIL_ZOOMED) < 0.05) {
                setZoomLevel(fitZoom);
            }
        } else {
            // Main composite - maintain scroll position
            const container = lightboxScrollRef.current;
            let scrollPercentX = 0.5; // Default to center
            let scrollPercentY = 0.5;

            if (container) {
                // Calculate current scroll position as percentage
                scrollPercentX =
                    (container.scrollLeft + container.clientWidth / 2) / container.scrollWidth;
                scrollPercentY =
                    (container.scrollTop + container.clientHeight / 2) / container.scrollHeight;
            }

            const currentIndex = availableZoomLevels.findIndex((level) => level >= zoomLevel);
            const prevIndex = Math.max(currentIndex - 1, 0);
            const newZoom = availableZoomLevels[prevIndex];

            setZoomLevel(newZoom);

            // Wait for render, then restore scroll position
            setTimeout(() => {
                if (container) {
                    const newScrollLeft =
                        scrollPercentX * container.scrollWidth - container.clientWidth / 2;
                    const newScrollTop =
                        scrollPercentY * container.scrollHeight - container.clientHeight / 2;
                    container.scrollLeft = newScrollLeft;
                    container.scrollTop = newScrollTop;
                }
            }, 0);
        }
    };

    const resetZoom = () => {
        const detailStartIndex = 1 + (artwork.images.croppedAlts?.length || 0);
        const isDetailImage = selectedImageIndex >= detailStartIndex;
        const currentlyFullscreen = document.fullscreenElement !== null;

        if (isDetailImage) {
            const detailZoom = currentlyFullscreen
                ? ZOOM_CONFIG.DETAIL_FULLSCREEN
                : calculateDetailNormalZoom();
            setFitZoomLevel(detailZoom);
            setZoomLevel(detailZoom);
        } else {
            const mainZoom = currentlyFullscreen
                ? ZOOM_CONFIG.MAIN_FULLSCREEN
                : ZOOM_CONFIG.MAIN_NORMAL;
            setZoomLevel(mainZoom);
        }
    };

    // ============================================
    // IMAGE QUALITY HELPERS
    // ============================================

    const preloadImage = (url: string, quality: string): Promise<void> => {
        return new Promise<void>((resolve, reject) => {
            const img = document.createElement("img") as HTMLImageElement;

            img.onload = () => {
                console.log(`✅ ${quality} quality loaded successfully`);
                resolve();
            };

            img.onerror = (error: string | Event) => {
                console.error(`❌ ${quality} quality failed to load:`, error);
                reject(new Error(`Failed to load ${quality} image`));
            };

            img.src = url;
            console.log(`🔄 Starting ${quality} quality load...`);
        });
    };

    const getCurrentImageUrl = () => {
        const isMobile = typeof window !== "undefined" && window.innerWidth < 1024;

        if (isMobile) {
            const cloudName = "dutoeewfl";
            const cleanPath = (
                hdImages[selectedImageIndex] || allImages[selectedImageIndex]
            ).replace(/^\//, "");
            return `https://res.cloudinary.com/${cloudName}/image/upload/${cleanPath}`;
        }

        const detailStartIndex = 1 + (artwork.images.croppedAlts?.length || 0);
        const isDetailImage = selectedImageIndex >= detailStartIndex;

        // For detail images: use HD version (2400px)
        if (isDetailImage && selectedImageIndex < hdImages.length) {
            const hdImage = hdImages[selectedImageIndex];
            if (hdImage) {
                return getCloudinaryUrl(hdImage, "large");
            }
        }

        // For main composite: use progressive loading system
        const hasHighRes = artwork.images.highRes;

        if (!hasHighRes) {
            const hdImage = hdImages[selectedImageIndex] || allImages[selectedImageIndex];
            return getCloudinaryUrl(hdImage, "large");
        }

        // Progressive quality switching based on zoom level
        if (zoomLevel >= 1.5) {
            if (hasHighRes.ultra && ultraResLoaded) {
                return hasHighRes.ultra;
            } else if (hasHighRes.medium && mediumResLoaded) {
                return hasHighRes.medium;
            }
        }

        if (zoomLevel >= 1.2 && hasHighRes.medium && mediumResLoaded) {
            return hasHighRes.medium;
        }

        if (hasHighRes.base) {
            return getCloudinaryUrl(hasHighRes.base, "large");
        }

        return getCloudinaryUrl(allImages[selectedImageIndex], "large");
    };

    const getQualityDescription = () => {
        const currentUrl = getCurrentImageUrl();

        if (currentUrl.includes("surface-1-composite-cropped-46")) {
            return "Ultra Quality (46MB)";
        } else if (currentUrl.includes("surface-1-composite-cropped-18")) {
            return "High Quality (18MB)";
        } else if (currentUrl.includes("surface-1-composite-cropped-8")) {
            return "Base Quality (8MB)";
        } else if (currentUrl.includes("blob.vercel-storage.com")) {
            return "High Resolution";
        } else {
            return "Standard Quality";
        }
    };

    // ============================================
    // IMAGE ARRAYS
    // ============================================

    // Main images - 1600px for display
    const allImages = [
        artwork.images.main,
        ...(artwork.images.croppedAlts || []),
        ...(artwork.images.detailsMedium || artwork.images.details || []),
    ];

    // HD images - 2400px for lightbox
    const hdImages = [
        artwork.images.main,
        ...(artwork.images.croppedAlts || []),
        ...(artwork.images.details || []),
    ];

    // ============================================
    // ARTWORK NAVIGATION
    // ============================================

    const router = useRouter();

    const currentIndex = artworks.findIndex((art) => art.id === artwork.id);
    const prevArtwork =
        currentIndex > 0 ? artworks[currentIndex - 1] : artworks[artworks.length - 1];
    const nextArtwork =
        currentIndex < artworks.length - 1 ? artworks[currentIndex + 1] : artworks[0];

    const navigateToArtwork = (slug: string) => {
        router.push(`/works/${slug}`);
    };

    // ============================================
    // RENDER
    // ============================================

    return (
        <div className="bg-white">
            {/* Artwork Navigation Arrows - Fixed Position */}
            <button
                onClick={() => navigateToArtwork(prevArtwork.slug)}
                className="fixed top-1/2 left-6 z-40 hidden -translate-y-1/2 text-neutral-400 transition-colors hover:text-neutral-800 lg:block"
                aria-label="Previous artwork"
            >
                <ChevronLeft size={40} strokeWidth={1} />
            </button>

            <button
                onClick={() => navigateToArtwork(nextArtwork.slug)}
                className="fixed top-1/2 right-6 z-40 hidden -translate-y-1/2 text-neutral-400 transition-colors hover:text-neutral-800 lg:block"
                aria-label="Next artwork"
            >
                <ChevronRight size={40} strokeWidth={1} />
            </button>

            {/* Main Layout */}
            <div className="flex flex-col transition-all duration-300 ease-in-out md:flex-row">
                {/* IMAGE SECTION */}
                <div className="order-1 w-full transition-all duration-300 ease-in-out md:order-2 md:flex-[2] lg:min-w-[400px]">
                    {/* Mobile + Tablet Header */}
                    <div className="flex items-center justify-between bg-white px-6 py-6 md:hidden">
                        <Link
                            href="/works"
                            className="flex items-center gap-2 text-sm text-neutral-600 transition-colors hover:text-neutral-800"
                            style={{ fontFamily: "Courier New, monospace" }}
                        >
                            <ArrowLeft size={16} strokeWidth={1} />
                            Back to portfolio
                        </Link>
                        <button
                            onClick={() => {
                                const cloudName = "dutoeewfl";
                                const cleanPath = allImages[selectedImageIndex].replace(/^\//, "");
                                const rawUrl = `https://res.cloudinary.com/${cloudName}/image/upload/${cleanPath}`;
                                window.open(rawUrl, "_blank");
                            }}
                            className="rounded-sm border border-neutral-300 px-3 py-2 text-xs font-light text-neutral-800 transition-colors hover:bg-neutral-800 hover:text-white"
                            style={{ transitionDuration: isImageTransitioning ? "300ms" : "500ms" }}
                        >
                            View HD
                        </button>
                    </div>

                    {/* Image Container */}
                    <div className="flex h-auto w-full items-center justify-center bg-white md:h-[80vh] md:px-4 md:py-8 lg:h-screen lg:px-2 lg:py-6">
                        <Image
                            key={allImages[selectedImageIndex]}
                            src={getCloudinaryUrl(allImages[selectedImageIndex], "large")}
                            alt={`${artwork.title} - Featured View`}
                            width={1200}
                            height={1500}
                            className={`h-auto w-full cursor-zoom-in object-contain transition-opacity duration-300 md:h-auto md:max-h-full md:w-auto md:max-w-full ${isImageTransitioning ? "opacity-0" : "opacity-100"}`}
                            onClick={() => {
                                if (typeof window !== "undefined" && window.innerWidth < 1024) {
                                    const cloudName = "dutoeewfl";
                                    const cleanPath = allImages[selectedImageIndex].replace(
                                        /^\//,
                                        "",
                                    );
                                    const rawUrl = `https://res.cloudinary.com/${cloudName}/image/upload/${cleanPath}`;
                                    window.open(rawUrl, "_blank");
                                } else {
                                    openLightbox(selectedImageIndex);
                                }
                            }}
                            priority
                        />
                    </div>
                </div>

                {/* DETAILS SIDEBAR */}
                <div className="order-2 flex w-full justify-center bg-white p-4 transition-all duration-300 ease-in-out md:order-1 md:flex-[0.8] lg:min-w-[260px] lg:justify-end lg:p-12">
                    <div className="w-full max-w-[85%] transform pb-40">
                        {/* Back Navigation - Desktop only */}
                        <div className="mb-8 hidden md:block lg:mb-16">
                            <Link
                                href="/works"
                                className="flex items-center gap-2 text-sm text-neutral-600 transition-colors hover:text-neutral-800"
                                style={{ fontFamily: "Courier New, monospace" }}
                            >
                                <ArrowLeft size={16} strokeWidth={1} />
                                Back to Portfolio
                            </Link>
                        </div>

                        {/* Details Section */}
                        <div className="space-y-8 pt-10 md:mt-52 lg:mt-38 lg:space-y-10">
                            <div>
                                <h1 className="mb-8 text-2xl leading-tight font-light text-neutral-800 md:text-3xl">
                                    {artwork.title}
                                </h1>
                                <div
                                    className="mb-8 space-y-2 text-neutral-600"
                                    style={{ fontFamily: "Courier New, monospace" }}
                                >
                                    <p className="text-xs lg:text-sm">{artwork.medium}</p>
                                    <p className="text-xs lg:text-sm">{artwork.dimensions}</p>
                                    <p className="text-sm lg:text-sm">{artwork.year}</p>
                                </div>
                            </div>

                            <div className="flex gap-3 pt-10">
                                <Link
                                    href={`/contact?artwork=${encodeURIComponent(artwork.title)}`}
                                    className="inline-flex w-24 items-center justify-center bg-neutral-800 py-2 text-xs font-light text-white transition-colors duration-300 hover:bg-neutral-700 lg:text-sm"
                                >
                                    Enquire
                                </Link>

                                <button
                                    onClick={() => openLightbox(selectedImageIndex)}
                                    className="hidden items-center justify-center border border-neutral-300 px-4 py-2 text-xs font-light text-neutral-600 transition-colors duration-300 hover:border-neutral-800 hover:text-neutral-800 md:inline-flex lg:text-sm"
                                >
                                    View HD
                                </button>
                            </div>

                            {/* Previous/Next Navigation - Mobile Only */}
                            <div className="flex items-center justify-between pt-4 md:hidden">
                                <button
                                    onClick={() => navigateToArtwork(prevArtwork.slug)}
                                    className="flex items-center gap-2 text-xs text-neutral-600 transition-colors hover:text-neutral-800"
                                    style={{ fontFamily: "Courier New, monospace" }}
                                >
                                    <ChevronLeft size={16} strokeWidth={1} />
                                    Prev
                                </button>
                                <button
                                    onClick={() => navigateToArtwork(nextArtwork.slug)}
                                    className="flex items-center gap-2 text-xs text-neutral-600 transition-colors hover:text-neutral-800"
                                    style={{ fontFamily: "Courier New, monospace" }}
                                >
                                    Next
                                    <ChevronRight size={16} strokeWidth={1} />
                                </button>
                            </div>

                            {/* Gallery - Mobile + Desktop */}
                            {artwork.images.details && artwork.images.details.length > 0 && (
                                <div className="mt-20 block md:hidden lg:mt-20 lg:block">
                                    {/* Rest of gallery code stays the same */}
                                    {/* Mobile: full-width stacked */}
                                    <div className="space-y-34 md:hidden">
                                        {artwork.images.details.map((detail, index) => (
                                            <div
                                                key={detail}
                                                className="relative left-1/2 w-screen -translate-x-1/2 px-4"
                                            >
                                                <Image
                                                    src={getCloudinaryUrl(detail, "large")}
                                                    alt={`${artwork.title} - Detail ${index + 1}`}
                                                    width={1200}
                                                    height={1500}
                                                    className="h-auto w-full"
                                                />
                                            </div>
                                        ))}
                                    </div>

                                    {/* Desktop: thumbnail grid */}
                                    <div className="hidden gap-3 lg:grid lg:grid-cols-5">
                                        <div
                                            className="relative aspect-[4/5] cursor-pointer overflow-hidden bg-neutral-100 transition-opacity hover:opacity-80"
                                            onClick={() => handleThumbnailClick(0)}
                                            onMouseEnter={() => prefetchImage(0)}
                                        >
                                            <Image
                                                src={getCloudinaryUrl(
                                                    artwork.images.main,
                                                    "medium",
                                                )}
                                                alt={`${artwork.title} - Main view`}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>

                                        {artwork.images.detailsThumb?.map((thumb, index) => {
                                            const imageIndex =
                                                1 +
                                                (artwork.images.croppedAlts?.length || 0) +
                                                index;
                                            return (
                                                <div
                                                    key={thumb}
                                                    className="relative aspect-[4/5] cursor-pointer overflow-hidden bg-neutral-100 transition-opacity hover:opacity-80"
                                                    onClick={() => handleThumbnailClick(imageIndex)}
                                                    onMouseEnter={() => prefetchImage(imageIndex)}
                                                >
                                                    <Image
                                                        src={getCloudinaryUrl(thumb, "medium")}
                                                        alt={`${artwork.title} - Detail ${index + 1}`}
                                                        fill
                                                        className="object-cover"
                                                    />
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Scale shot, full width */}
            {artwork.images.scaleWide && (
                <div className="w-full bg-white pt-32 pb-0 md:pt-48">
                    <Image
                        src={getCloudinaryUrl(artwork.images.scaleWide, "large")}
                        alt={
                            artwork.scaleAlt ??
                            `${artwork.title} installed, with a figure for scale`
                        }
                        width={3840}
                        height={2417}
                        sizes="100vw"
                        className="h-auto w-full"
                    />
                </div>
            )}
            {/* Tablet Gallery */}
            {artwork.images.details && artwork.images.details.length > 0 && (
                <div className="hidden bg-white px-4 py-8 md:block lg:hidden">
                    <div className="mx-auto grid max-w-4xl grid-cols-10 gap-3">
                        <button
                            onClick={() => handleThumbnailClick(0)}
                            onMouseEnter={() => prefetchImage(0)}
                            className="relative aspect-[4/5] overflow-hidden bg-neutral-100 transition-opacity hover:opacity-80"
                        >
                            <Image
                                src={getCloudinaryUrl(artwork.images.main, "medium")}
                                alt={`${artwork.title} - Main view`}
                                fill
                                className="object-cover"
                            />
                        </button>

                        {artwork.images.detailsThumb?.map((thumb, index) => {
                            const imageIndex =
                                1 + (artwork.images.croppedAlts?.length || 0) + index;
                            return (
                                <button
                                    key={thumb}
                                    onClick={() => handleThumbnailClick(imageIndex)}
                                    onMouseEnter={() => prefetchImage(imageIndex)}
                                    className="relative aspect-[4/5] overflow-hidden bg-neutral-100 transition-opacity hover:opacity-80"
                                >
                                    <Image
                                        src={getCloudinaryUrl(thumb, "medium")}
                                        alt={`${artwork.title} - Detail ${index + 1}`}
                                        fill
                                        className="object-cover"
                                    />
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* Lightbox */}
            {lightboxOpen &&
                (() => {
                    const detailStartIndex = 1 + (artwork.images.croppedAlts?.length || 0);
                    const isDetailImage = selectedImageIndex >= detailStartIndex;
                    const bgColor = isDetailImage ? "#ffffff" : "#e9e9e9";

                    return (
                        <div
                            className="fixed inset-0 z-50 overflow-auto"
                            style={{ backgroundColor: bgColor }}
                        >
                            {/* Close button */}
                            {zoomLevel < 2.0 && (
                                <button
                                    onClick={closeLightbox}
                                    className="fixed top-4 right-8 z-20 text-neutral-800 hover:text-neutral-600"
                                >
                                    <X size={40} strokeWidth={1} />
                                </button>
                            )}

                            {/* Previous/Next arrows */}
                            {allImages.length > 1 && zoomLevel < 2.0 && (
                                <>
                                    <button
                                        onClick={() => navigateLightboxImage("prev")}
                                        className="fixed top-1/2 left-6 z-20 -translate-y-1/2 text-neutral-800 transition-colors hover:text-neutral-600"
                                        aria-label="Previous image"
                                    >
                                        <ChevronLeft size={40} strokeWidth={1} />
                                    </button>

                                    <button
                                        onClick={() => navigateLightboxImage("next")}
                                        className="fixed top-1/2 right-6 z-20 -translate-y-1/2 text-neutral-800 transition-colors hover:text-neutral-600"
                                        aria-label="Next image"
                                    >
                                        <ChevronRight size={40} strokeWidth={1} />
                                    </button>
                                </>
                            )}

                            {/* Zoom controls */}
                            {(() => {
                                const detailStartIndex =
                                    1 + (artwork.images.croppedAlts?.length || 0);
                                const isDetailImage = selectedImageIndex >= detailStartIndex;
                                const isAtFit = Math.abs(zoomLevel - fitZoomLevel) < 0.05;

                                if (isDetailImage) {
                                    // Detail image controls - minimal
                                    return (
                                        <div className="fixed top-4 left-4 z-20 hidden flex-col gap-2 lg:flex">
                                            <button
                                                onClick={isAtFit ? zoomIn : zoomOut}
                                                className="flex items-center justify-center text-neutral-800 transition-colors hover:text-neutral-600"
                                            >
                                                <span
                                                    className="text-5xl leading-none"
                                                    style={{ fontWeight: 100 }}
                                                >
                                                    {isAtFit ? "+" : "−"}
                                                </span>
                                            </button>

                                            <button
                                                onClick={toggleFullscreen}
                                                className="relative flex items-center justify-center text-neutral-800 transition-colors hover:text-neutral-600"
                                                style={{ width: "40px", height: "40px" }}
                                                title={
                                                    isFullscreen
                                                        ? "Exit fullscreen"
                                                        : "Enter fullscreen"
                                                }
                                            >
                                                {isFullscreen ? (
                                                    <span
                                                        className="text-lg leading-none"
                                                        style={{
                                                            fontWeight: 100,
                                                            fontFamily: "system-ui",
                                                        }}
                                                    >
                                                        <span
                                                            className="absolute"
                                                            style={{ top: "6px", right: "6px" }}
                                                        >
                                                            ↙
                                                        </span>
                                                        <span
                                                            className="absolute"
                                                            style={{
                                                                bottom: "0px",
                                                                left: "6px",
                                                            }}
                                                        >
                                                            ↗
                                                        </span>
                                                    </span>
                                                ) : (
                                                    <span
                                                        className="text-lg leading-none"
                                                        style={{
                                                            fontWeight: 100,
                                                            fontFamily: "system-ui",
                                                        }}
                                                    >
                                                        <span
                                                            className="absolute"
                                                            style={{ top: "6px", right: "6px" }}
                                                        >
                                                            ↗
                                                        </span>
                                                        <span
                                                            className="absolute"
                                                            style={{
                                                                bottom: "0px",
                                                                left: "6px",
                                                            }}
                                                        >
                                                            ↙
                                                        </span>
                                                    </span>
                                                )}
                                            </button>
                                        </div>
                                    );
                                } else {
                                    // Main composite controls - full
                                    const isAtMaxZoom = zoomLevel >= maxZoom;

                                    return (
                                        <div
                                            className="fixed top-4 left-4 z-20 hidden flex-col gap-2 lg:flex"
                                            style={{ width: "110px" }}
                                        >
                                            <button
                                                onClick={zoomIn}
                                                disabled={isAtMaxZoom}
                                                className={`rounded bg-neutral-800/70 px-3 py-2 text-xs text-white ${
                                                    isAtMaxZoom
                                                        ? "cursor-not-allowed opacity-40"
                                                        : "hover:bg-neutral-800/90"
                                                }`}
                                            >
                                                + Zoom In
                                            </button>
                                            <button
                                                onClick={zoomOut}
                                                className="rounded bg-neutral-800/70 px-3 py-2 text-xs text-white hover:bg-neutral-800/90"
                                            >
                                                - Zoom Out
                                            </button>
                                            <button
                                                onClick={resetZoom}
                                                className="rounded bg-neutral-800/70 px-3 py-2 text-xs text-white hover:bg-neutral-800/90"
                                            >
                                                Reset
                                            </button>
                                            <div className="rounded bg-neutral-800/70 px-3 py-2 text-center text-xs text-white">
                                                {Math.round(zoomLevel * 100)}%
                                            </div>
                                            {allImages.length > 1 && zoomLevel >= 2.0 && (
                                                <div className="flex gap-3">
                                                    <button
                                                        onClick={() =>
                                                            navigateLightboxImage("prev")
                                                        }
                                                        className="flex flex-1 items-center justify-center rounded bg-neutral-800/70 px-3 py-1.5 text-white hover:bg-neutral-800/90"
                                                        aria-label="Previous image"
                                                    >
                                                        <ChevronLeft size={20} strokeWidth={1.5} />
                                                    </button>
                                                    <button
                                                        onClick={() =>
                                                            navigateLightboxImage("next")
                                                        }
                                                        className="flex flex-1 items-center justify-center rounded bg-neutral-800/70 px-3 py-1.5 text-white hover:bg-neutral-800/90"
                                                        aria-label="Next image"
                                                    >
                                                        <ChevronRight size={20} strokeWidth={1.5} />
                                                    </button>
                                                </div>
                                            )}

                                            <div className="flex gap-3">
                                                <button
                                                    onClick={toggleFullscreen}
                                                    className="flex flex-1 items-center justify-center rounded bg-neutral-800/70 px-3 py-1 text-white hover:bg-neutral-800/90"
                                                    title={
                                                        isFullscreen
                                                            ? "Exit fullscreen"
                                                            : "Enter fullscreen"
                                                    }
                                                >
                                                    <span
                                                        className="relative"
                                                        style={{
                                                            width: "24px",
                                                            height: "24px",
                                                            display: "block",
                                                        }}
                                                    >
                                                        {isFullscreen ? (
                                                            <span
                                                                className="leading-none"
                                                                style={{
                                                                    fontWeight: 100,
                                                                    fontFamily: "system-ui",
                                                                }}
                                                            >
                                                                <span
                                                                    className="absolute"
                                                                    style={{
                                                                        top: "2px",
                                                                        right: "2px",
                                                                        fontSize: "12px",
                                                                    }}
                                                                >
                                                                    ↙
                                                                </span>
                                                                <span
                                                                    className="absolute"
                                                                    style={{
                                                                        bottom: "0px",
                                                                        left: "3px",
                                                                        fontSize: "12px",
                                                                    }}
                                                                >
                                                                    ↗
                                                                </span>
                                                            </span>
                                                        ) : (
                                                            <span
                                                                className="leading-none"
                                                                style={{
                                                                    fontWeight: 100,
                                                                    fontFamily: "system-ui",
                                                                }}
                                                            >
                                                                <span
                                                                    className="absolute"
                                                                    style={{
                                                                        top: "2px",
                                                                        right: "2px",
                                                                        fontSize: "12px",
                                                                    }}
                                                                >
                                                                    ↗
                                                                </span>
                                                                <span
                                                                    className="absolute"
                                                                    style={{
                                                                        bottom: "0px",
                                                                        left: "2px",
                                                                        fontSize: "12px",
                                                                    }}
                                                                >
                                                                    ↙
                                                                </span>
                                                            </span>
                                                        )}
                                                    </span>
                                                </button>
                                                {zoomLevel >= 2.0 && (
                                                    <button
                                                        onClick={closeLightbox}
                                                        className="flex flex-1 items-center justify-center rounded bg-neutral-800/70 px-3 py-1 text-white hover:bg-neutral-800/90"
                                                        aria-label="Close"
                                                    >
                                                        <X size={20} strokeWidth={1.5} />
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    );
                                }
                            })()}

                            {/* Image container */}
                            <div
                                ref={lightboxScrollRef}
                                className="w-full overflow-auto"
                                style={{
                                    height: "100vh",
                                    overflow: (() => {
                                        const detailStartIndex =
                                            1 + (artwork.images.croppedAlts?.length || 0);
                                        const isDetailImage =
                                            selectedImageIndex >= detailStartIndex;
                                        const isAtFit = Math.abs(zoomLevel - fitZoomLevel) < 0.05;
                                        if (isDetailImage && isFullscreen && isAtFit) {
                                            return "hidden";
                                        }
                                        return "auto";
                                    })(),
                                }}
                            >
                                <div
                                    className="flex items-center justify-center"
                                    style={{
                                        width: `${1200 * zoomLevel}px`,
                                        height: `${1500 * zoomLevel}px`,
                                        minWidth: "100%",
                                        minHeight: "100%",
                                    }}
                                >
                                    <Image
                                        src={getCurrentImageUrl()}
                                        alt={`${artwork.title} - ${getQualityDescription()}`}
                                        width={1200 * zoomLevel}
                                        height={1500 * zoomLevel}
                                        className={(() => {
                                            const detailStartIndex =
                                                1 + (artwork.images.croppedAlts?.length || 0);
                                            const isDetailImage =
                                                selectedImageIndex >= detailStartIndex;
                                            return isDetailImage
                                                ? "cursor-zoom-in"
                                                : "cursor-default";
                                        })()}
                                        style={{ maxWidth: "none", maxHeight: "none" }}
                                        onClick={handleImageClick}
                                        priority
                                        quality={95}
                                    />
                                </div>
                            </div>
                        </div>
                    );
                })()}
        </div>
    );
}
