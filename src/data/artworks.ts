// src/data/artworks.ts - Updated with complete highRes for all surfaces
export interface Artwork {
    id: number;
    slug: string;
    title: string;
    year: string;
    medium: string;
    dimensions: string;
    description: string;
    alt: string;
    scaleAlt?: string;
    maxZoom?: number;
    images: {
        main: string; // Main image filename (Cloudinary path)
        featured?: string; // Optional featured image
        featuredMobile?: string; // Optional featured mobile image
        cropped?: string; // Optional cropped version
        scaleWide?: string;

        croppedAlts?: string[]; // Optional alternative cropped versions

        // Detail images (three-tier system
        details?: string[]; // HD versions (2400px) - for lightbox
        detailsMedium?: string[]; // Medium versions (1600px) - for main display
        detailsThumb?: string[]; // Thumbnails (400px) - for grid

        // Gallery view images (optional - different angles)
        gallery?: {
            front?: {
                hd?: string;
                medium?: string;
                thumb?: string;
            };
            main?: {
                hd?: string;
                medium?: string;
                thumb?: string;
            };
            left1?: {
                hd?: string;
                medium?: string;
                thumb?: string;
            };
            left2?: {
                hd?: string;
                medium?: string;
                thumb?: string;
            };
        };

        // Progressive loading for main composite (optional)
        highRes?: {
            base?: string; // 8MB Cloudinary version (fast loading)
            medium?: string; // ~18MB Blob version (background preload)
            ultra?: string; // ~46MB Blob version (on-demand ultra quality)
        };
    };
    category?: string;
    available?: boolean;
}

// Updated artwork data - with all highRes configured
export const artworks: Artwork[] = [
    {
        id: 1,
        slug: "surface1",
        title: "Surface I",
        year: "2025",
        medium: "Oil pastel on wood",
        dimensions: "120 × 156 cm",
        description:
            "Dark slabs across a glowing copper ground. One of three large panels from 2025, built from Mars surface data. Oil pastel on wood, 120 × 156 cm.",
        alt: "Painting of the Martian surface, dark slabs strewn across a glowing copper ground with cloud gathering along the top edge.",
        maxZoom: 8.0,

        images: {
            // Main composite image (4096px)
            main: "v1769009840/surface-1-main-8.jpg",

            featured: "v1794957225/Gallery_Daria_s1.jpg",
            featuredMobile: "v1769009840/surface-1-main-8.jpg",

            // Cropped version
            cropped: "v1769009834/surface-1-cropped-9.jpg",

            // Wide scale version
            scaleWide: "surface-1-scale-wide.jpg",

            // High-res progressive loading (Vercel blob storage)
            highRes: {
                base: "v1769009834/surface-1-cropped-9.jpg",
                medium: "https://55gtw6fsesomiucf.public.blob.vercel-storage.com/composite/surface-1-cropped-20.jpg",
                ultra: "https://55gtw6fsesomiucf.public.blob.vercel-storage.com/composite/surface-1-cropped-74.jpg",
            },

            // Detail images - HD versions (2400px) - NOW INCLUDING GALLERY
            details: [
                // Gallery views first
                "surface-1-scale-portrait.jpg",
                "v1764979405/surface-1-g-left-2-24.jpg",
                // Close-up details
                "v1765331078/surface-1-closeup-2-24.jpg",
                "v1765331076/surface-1-closeup-1-24.jpg",
                "v1765331082/surface-1-closeup-6-24.jpg",
                "v1765331088/surface-1-closeup-8-24.jpg",
                "v1765331089/surface-1-closeup-3-24.jpg",
                "v1765331045/surface-1-closeup-4-24.jpg",
                // "v1765331086/surface-1-closeup-5-24.jpg",

                "v1765331084/surface-1-closeup-10-24.jpg",
                // "v1765331072/surface-1-closeup-11-24.jpg",
                // "v1765331071/surface-1-closeup-12-24.jpg",
                // "v1765331064/surface-1-closeup-13-24.jpg",
                // "v1765331092/surface-1-closeup-14-24.jpg",
            ],

            // Detail images - Medium versions (1600px) - NOW INCLUDING GALLERY
            detailsMedium: [
                // Gallery views first
                "surface-1-scale-portrait.jpg",
                "v1764979393/surface-1-g-left-2-16.jpg",
                // Close-up details
                "v1765331050/surface-1-closeup-2-16.jpg",
                "v1765331045/surface-1-closeup-1-16.jpg",
                "v1765331054/surface-1-closeup-6-16.jpg",
                "v1765331045/surface-1-closeup-8-16.jpg",
                "v1765331049/surface-1-closeup-3-16.jpg",
                "v1765331056/surface-1-closeup-4-16.jpg",
                // "v1765331048/surface-1-closeup-5-16.jpg",

                "v1765331055/surface-1-closeup-10-16.jpg",
                // "v1765331064/surface-1-closeup-11-16.jpg",
                // "v1765331071/surface-1-closeup-12-16.jpg",
                // "v1765331066/surface-1-closeup-13-16.jpg",
                // "v1765331072/surface-1-closeup-14-16.jpg",
            ],

            // Detail images - Thumbnails (400px) - NOW INCLUDING GALLERY
            detailsThumb: [
                // Gallery views first
                "surface-1-scale-portrait.jpg",
                "v1764978483/surface-1-g-left-2-thumb.jpg",
                // Close-up details
                "v1765330904/surface-1-closeup-2-thumb-b.jpg",
                "v1765330905/surface-1-closeup-1-thumb-b.jpg",
                "v1765330904/surface-1-closeup-6-thumb-b.jpg",
                "v1765330905/surface-1-closeup-8-thumb-b.jpg",
                "v1765330906/surface-1-closeup-3-thumb-b.jpg",
                "v1765330905/surface-1-closeup-4-thumb-b.jpg",
                // "v1765330905/surface-1-closeup-5-thumb-b.jpg",

                "v1765330907/surface-1-closeup-10-thumb-b.jpg",
                // "v1765330907/surface-1-closeup-11-thumb-b.jpg",
                // "v1765330907/surface-1-closeup-12-thumb-b.jpg",
                // "v1765330906/surface-1-closeup-13-thumb-b.jpg",
                // "v1765330906/surface-1-closeup-14-thumb-b.jpg",
            ],
        },

        available: true,
    },
    {
        id: 2,
        slug: "surface2",
        title: "Surface II",
        year: "2025",
        medium: "Oil pastel on wood",
        dimensions: "120 × 156 cm",
        description:
            "Raised ground catching copper light beneath a darkened haze. A large 2025 panel from the Surfaces series, built from Mars data. Oil pastel on wood.",
        alt: "Raised Martian ground catching copper light along its ridges beneath a soft darkened haze, in purple-brown relief.",
        maxZoom: 8.0,
        images: {
            // Main composite image (4096px)
            main: "v1767658373/surface-2-main-6.jpg",
            scaleWide: "surface-2-scale-wide.jpg",

            featured: "v1774738034/surface-2-g-front-wide-40.jpg", // featured image
            featuredMobile: "v1798505744/surface-2-scale-portrait.jpg",

            // High-res progressive loading (Vercel blob storage)
            highRes: {
                base: "v1767658376/surface-2-cropped-8.jpg",
                medium: "https://55gtw6fsesomiucf.public.blob.vercel-storage.com/composite/surface-2-cropped-17.jpg",
                ultra: "https://55gtw6fsesomiucf.public.blob.vercel-storage.com/composite/surface-2-cropped-64.jpg",
            },
            // Detail images - HD versions (2400px) - INCLUDING GALLERY
            details: [
                // Gallery views first
                "v1798505744/surface-2-scale-portrait.jpg",

                "v1767658254/surface-2-g-left-2-24.jpg",
                // Close-up details

                "v1767658902/surface-2-closeup-2-24.jpg",

                "v1767658902/surface-2-closeup-3-24.jpg",

                "v1767658912/surface-2-closeup-7-24.jpg",

                "v1767658919/surface-2-closeup-6-24.jpg",

                "v1767658988/surface-2-closeup-10-24.jpg",

                "v1767658981/surface-2-closeup-11-24.jpg",

                "v1767658981/surface-2-closeup-5-24.jpg",

                // "v1767658988/surface-2-closeup-12-24.jpg",
                // "v1767658973/surface-2-closeup-13-24.jpg",
                // "v1767658982/surface-2-closeup-14-24.jpg",
                // "v1767658986/surface-2-closeup-8-24.jpg",
            ],
            // Detail images - Medium versions (1600px) - INCLUDING GALLERY
            detailsMedium: [
                // Gallery views first
                "v1798505744/surface-2-scale-portrait.jpg",

                "v1767658244/surface-2-g-left-2-16.jpg",
                // Close-up details

                "v1767658868/surface-2-closeup-2-16.jpg",

                "v1767658871/surface-2-closeup-3-16.jpg",

                "v1767658875/surface-2-closeup-7-16.jpg",

                "v1767658893/surface-2-closeup-6-16.jpg",

                "v1767658884/surface-2-closeup-10-16.jpg",

                "v1767658876/surface-2-closeup-11-16.jpg",

                "v1767658873/surface-2-closeup-5-16.jpg",

                // "v1767658882/surface-2-closeup-12-16.jpg",
                // "v1767658887/surface-2-closeup-13-16.jpg",
                // "v1767658888/surface-2-closeup-14-16.jpg",
                // "v1767658891/surface-2-closeup-8-16.jpg",
            ],
            // Detail images - Thumbnails (400px) - INCLUDING GALLERY
            detailsThumb: [
                // Gallery views first
                "v1798505744/surface-2-scale-portrait.jpg",

                "v1767657838/surface-2-g-left-2-thumb.jpg",
                // Close-up details

                "v1767657831/surface-2-closeup-2-thumb-b.jpg",

                "v1767657832/surface-2-closeup-3-thumb-b.jpg",

                "v1767657842/surface-2-closeup-7-thumb-b.jpg",

                "v1767657841/surface-2-closeup-6-thumb-b.jpg",

                "v1767657843/surface-2-closeup-10-thumb-b.jpg",

                "v1767657832/surface-2-closeup-11-thumb-b.jpg",

                "v1767657839/surface-2-closeup-5-thumb-b.jpg",

                // "v1767657832/surface-2-closeup-12-thumb-b.jpg",
                // "v1767657833/surface-2-closeup-13-thumb-b.jpg",
                // "v1767657834/surface-2-closeup-14-thumb-b.jpg",
                // "v1767657842/surface-2-closeup-8-thumb-b.jpg",
            ],
        },
        available: true,
    },
    {
        id: 3,
        slug: "surface3",
        title: "Surface III",
        year: "2025",
        medium: "Oil pastel on wood",
        dimensions: "120 × 156 cm",

        description:
            "Ridged terrain filling the panel edge to edge. The third of three large 2025 works, built from Mars surface data. Oil pastel on wood, 120 × 156 cm.",
        alt: "Ridged purple and maroon Mars terrain running the full height of the panel, with a pale copper clearing at the centre.",

        maxZoom: 8.0,
        images: {
            main: "v1768509969/surface-3-main-7.jpg",
            scaleWide: "surface-3-scale-wide.jpg",
            featured: "v1774738074/surface-3-g-left-1-wide-40.jpg",
            featuredMobile: "v1768474667/surface-3-g-left-1-24.jpg",

            cropped: "v1768509978/surface-3-cropped-8.jpg",
            croppedAlts: [],
            details: [
                "surface-3-scale-portrait.jpg",
                "v1768474667/surface-3-g-left-1-24.jpg",
                "v1768512469/surface-3-closeup-7-24.jpg",
                "v1768513133/surface-3-closeup-9-24.jpg",

                "v1768510092/surface-3-closeup-1-24.jpg",
                "v1768510093/surface-3-closeup-8-24.jpg",

                "v1768510083/surface-3-closeup-2-24.jpg",
                "v1768510098/surface-3-closeup-3-24.jpg",
                // "v1768510046/surface-3-closeup-4-24.jpg",
                // "v1768510091/surface-3-closeup-5-24.jpg",
                "v1768510110/surface-3-closeup-6-24.jpg",
            ],
            detailsMedium: [
                "surface-3-scale-portrait.jpg",
                "v1768474665/surface-3-g-left-1-16.jpg",

                "v1768512465/surface-3-closeup-7-16.jpg",
                "v1768513132/surface-3-closeup-9-16.jpg",

                "v1768510046/surface-3-closeup-1-16.jpg",
                "v1768510093/surface-3-closeup-8-24.jpg",
                "v1768510046/surface-3-closeup-2-16.jpg",
                "v1768510063/surface-3-closeup-3-16.jpg",
                // "v1768510052/surface-3-closeup-4-16.jpg",
                // "v1768510042/surface-3-closeup-5-16.jpg",
                "v1768510053/surface-3-closeup-6-16.jpg",
            ],
            detailsThumb: [
                "surface-3-scale-portrait.jpg",
                "v1768392656/surface-3-g-left-1-thumb.jpg",

                "v1768512300/surface-3-closeup-7-thumb-b.jpg",
                "v1768513136/surface-3-closeup-9-thumb-b.jpg",

                "v1768510139/surface-3-closeup-1-thumb-b.jpg",
                "v1768510142/surface-3-closeup-8-thumb-b.jpg",
                "v1768510140/surface-3-closeup-2-thumb-b.jpg",
                "v1768510140/surface-3-closeup-3-thumb-b.jpg",
                // "v1768510143/surface-3-closeup-4-thumb-b.jpg",
                // "v1768510143/surface-3-closeup-5-thumb-b.jpg",
                "v1768510141/surface-3-closeup-6-thumb-b.jpg",
            ],
            highRes: {
                base: "v1768509978/surface-3-cropped-8.jpg",
                medium: "https://55gtw6fsesomiucf.public.blob.vercel-storage.com/composite/surface-3-cropped-18.jpg",
                ultra: "https://55gtw6fsesomiucf.public.blob.vercel-storage.com/composite/surface-3-cropped-69.jpg",
            },
        },
        category: "surfaces",
        available: true,
    },
    {
        id: 4,
        slug: "surface4",
        title: "Surface IV",
        year: "2019",
        medium: "Mixed media on wood",
        dimensions: "42.5 × 62 cm",
        description:
            "The earliest work in the Surfaces series and the smallest, made in 2019. Dark ridges drifting across warm orange Mars terrain. Mixed media on wood.",
        alt: "Dark blue-black ridges scattered in dense drifts across a warm orange ground, thinning to a solid dark band at the foot.",
        maxZoom: 4.0,
        images: {
            main: "v1762205836/surface-4-main-7.jpg",
            scaleWide: "surface-4-scale-wide.jpg",
            cropped: "v1761674574/surface-4-cropped-9.jpg",
            croppedAlts: [],
            details: [
                "surface-4-scale-portrait.jpg",
                "v1768359026/surface-4-closeup-1-24.jpg",
                // "v1768359023/surface-4-closeup-2-24.jpg",
                "v1768359015/surface-4-closeup-3-24.jpg",
                "v1768359020/surface-4-closeup-4-24.jpg",
            ],
            detailsMedium: [
                // Add 1600px versions here
                "surface-4-scale-portrait.jpg",
                "v1768359014/surface-4-closeup-1-16.jpg",
                // "v1768359022/surface-4-closeup-2-16.jpg",
                "v1768359011/surface-4-closeup-3-16.jpg",
                "v1768359002/surface-4-closeup-4-16.jpg",
            ],
            detailsThumb: [
                // Add 400px thumbnail versions here
                "surface-4-scale-portrait.jpg",
                "v1768358930/surface-4-closeup-1-thumb-b.jpg",
                // "v1768358931/surface-4-closeup-2-thumb-b.jpg",
                "v1768358931/surface-4-closeup-3-thumb-b.jpg",
                "v1768358932/surface-4-closeup-4-thumb-b.jpg",
            ],
            highRes: {
                base: "v1761586624/surface-4-cropped-9.jpg",
                medium: "https://55gtw6fsesomiucf.public.blob.vercel-storage.com/composite/surface-4-cropped-18.jpg",
                ultra: "https://55gtw6fsesomiucf.public.blob.vercel-storage.com/composite/surface-4-cropped-21.jpg",
            },
        },
        category: "surfaces",
        available: true,
    },
    {
        id: 5,
        slug: "surface5",
        title: "Surface V",
        year: "2020",
        medium: "Mixed media on wood",
        dimensions: "65 × 70 cm",
        description:
            "Pale blue and cream, the lightest work in the series. An early panel from 2020, one of only two to step outside the copper palette. Mixed media on wood.",
        alt: "Pale blue broken by drifts of cream white beneath a soft white upper field, with a faint diagonal crossing the lower left.",
        maxZoom: 4.0,
        images: {
            main: "v1761587672/surface-5-main-7.jpg",
            scaleWide: "surface-5-scale-wide.jpg",
            featured: "v1777991254/surface-5-main-wide-40.jpg",
            featuredMobile: "v1761587672/surface-5-main-7.jpg",
            cropped: "v1761587680/surface-5-cropped-8.jpg",
            croppedAlts: [],
            details: [
                "surface-5-scale-portrait.jpg",
                "v1768443855/surface-5-closeup-1-24.jpg",
                "v1768443869/surface-5-closeup-2-24.jpg",
                "v1768443848/surface-5-closeup-3-24.jpg",
            ],
            detailsMedium: [
                "surface-5-scale-portrait.jpg",
                "v1768443865/surface-5-closeup-1-16.jpg",
                "v1768443867/surface-5-closeup-2-16.jpg",
                "v1768443860/surface-5-closeup-3-16.jpg",
            ],
            detailsThumb: [
                "surface-5-scale-portrait.jpg",
                "v1768443842/surface-5-closeup-1-thumb-b.jpg",
                "v1768443840/surface-5-closeup-2-thumb-b.jpg",
                "v1768443832/surface-5-closeup-3-thumb-b.jpg",
            ],

            highRes: {
                base: "v1761587680/surface-5-cropped-8.jpg",
                medium: "https://55gtw6fsesomiucf.public.blob.vercel-storage.com/composite/surface-5-cropped-9.jpg",
                ultra: "https://55gtw6fsesomiucf.public.blob.vercel-storage.com/composite/surface-5-cropped-17.jpg",
            },
        },
        category: "surfaces",
        available: true,
    },
    {
        id: 6,
        slug: "surface6",
        title: "Surface VI",
        year: "2022",
        medium: "Mixed media on wood",
        dimensions: "70 × 95 cm",
        description:
            "A gradient from pale copper into black over fine ruling. One of two reductive panels made in 2022. Mixed media on wood, 70 × 95 cm.",
        alt: "A smooth gradient from pale copper into black over fine horizontal ruling, the lower half dense black flecked with copper.",
        maxZoom: 4.0,
        images: {
            main: "v1761608329/surface-6-main-7.jpg",
            scaleWide: "surface-6-scale-wide.jpg",
            featured: "v1777992478/surface-6-main-wide-40.jpg",
            featuredMobile: "v1761608329/surface-6-main-7.jpg",
            cropped: "v1761612469/surface-6-cropped-9.jpg",
            croppedAlts: [],
            details: [
                "surface-6-scale-portrait.jpg",
                "v1768443974/surface-6-closeup-1-24.jpg",
                // "v1768443950/surface-6-closeup-2-24.jpg",
                "v1768443971/surface-6-closeup-3-24.jpg",
                // "v1768443967/surface-6-closeup-4-24.jpg",
                "v1768443958/surface-6-closeup-5-24.jpg",
            ],
            detailsMedium: [
                "surface-6-scale-portrait.jpg",
                "v1768443945/surface-6-closeup-1-16.jpg",
                // "v1768443961/surface-6-closeup-2-16.jpg",
                "v1768443958/surface-6-closeup-3-16.jpg",
                // "v1768443956/surface-6-closeup-4-16.jpg",
                "v1768443949/surface-6-closeup-5-16.jpg",
            ],
            detailsThumb: [
                "surface-6-scale-portrait.jpg",
                "v1768443930/surface-6-closeup-1-thumb-b.jpg",
                // "v1768443938/surface-6-closeup-2-thumb-b.jpg",
                "v1768443934/surface-6-closeup-3-thumb-b.jpg",
                // "v1768443927/surface-6-closeup-4-thumb-b.jpg",
                "v1768443932/surface-6-closeup-5-thumb-b.jpg",
            ],

            highRes: {
                base: "v1761608332/surface-6-cropped-9.jpg",
                medium: "https://55gtw6fsesomiucf.public.blob.vercel-storage.com/composite/surface-6-cropped-19.jpg",
                ultra: "https://55gtw6fsesomiucf.public.blob.vercel-storage.com/composite/surface-6-cropped-30.jpg",
            },
        },
        category: "surfaces",
        available: true,
    },
    {
        id: 7,
        slug: "surface7",
        title: "Surface VII",
        year: "2022",
        medium: "Mixed media on wood",
        dimensions: "70 × 95 cm",
        description:
            "A black mass spreading across a ruled copper field. Made alongside Surface VI in 2022 and the same size. Mixed media on wood, 70 × 95 cm.",
        alt: "A black mass spreading across a ruled copper field, with a thick band of unbroken black along the lower edge.",
        maxZoom: 4.0,
        images: {
            main: "v1761674559/surface-7-main-7.jpg",
            scaleWide: "surface-7-scale-wide.jpg",
            cropped: "v1761674561/surface-7-cropped-9.jpg",
            croppedAlts: [],
            details: [
                "surface-7-scale-portrait.jpg",
                "v1768444106/surface-7-closeup-1-24.jpg",
                "v1768444101/surface-7-closeup-2-24.jpg",
                "v1768444082/surface-7-closeup-4-24.jpg",
            ],
            detailsMedium: [
                "surface-7-scale-portrait.jpg",
                "v1768444106/surface-7-closeup-1-24.jpg",
                "v1768444095/surface-7-closeup-2-16.jpg",
                "v1768444090/surface-7-closeup-4-16.jpg",
            ],
            detailsThumb: [
                "surface-7-scale-portrait.jpg",
                "v1768444073/surface-7-closeup-1-thumb-b.jpg",
                "v1768444065/surface-7-closeup-2-thumb-b.jpg",
                "v1768444070/surface-7-closeup-4-thumb-b.jpg",
            ],
            highRes: {
                base: "v1761608403/surface-7-cropped-9.jpg",
                medium: "https://55gtw6fsesomiucf.public.blob.vercel-storage.com/composite/surface-7-cropped-19.jpg",
                ultra: "https://55gtw6fsesomiucf.public.blob.vercel-storage.com/composite/surface-7-cropped-32.jpg",
            },
        },
        category: "surfaces",
        available: true,
    },
    {
        id: 8,
        slug: "surface8",
        title: "Surface VIII",
        year: "2024",
        medium: "Acrylic & oil pastel on wood",
        dimensions: "85 × 95 cm",
        description:
            "Pink and cream over cool grey. The only work in the series to use acrylic, made in 2024. Acrylic and oil pastel on wood, 85 × 95 cm.",
        alt: "Pale pink and cream over a cool grey ground, the grey breaking through in drifts across the lower half.",
        maxZoom: 4.0,
        images: {
            main: "v1761660151/surface-8-main-7.jpg",
            scaleWide: "surface-8-scale-wide.jpg",
            featured: "v1777992699/surface-8-main-wide-40.jpg",
            featuredMobile: "v1761660151/surface-8-main-7.jpg",
            cropped: "v1761657106/surface-8-cropped-8.jpg",
            croppedAlts: [],
            details: [
                "surface-8-scale-portrait.jpg",
                "v1768444388/surface-8-g-left-24.jpg",
                "v1768444420/surface-8-closeup-1-24.jpg",
                // "v1768444409/surface-8-closeup-2-24.jpg",
                "v1768444415/surface-8-closeup-3-24.jpg",
            ],

            detailsMedium: [
                "surface-8-scale-portrait.jpg",
                "v1768444390/surface-8-g-left-16.jpg",
                "v1768444406/surface-8-closeup-1-16.jpg",
                // "v1768444397/surface-8-closeup-2-16.jpg",
                "v1768444403/surface-8-closeup-3-16.jpg",
            ],

            detailsThumb: [
                "surface-8-scale-portrait.jpg",
                "v1768444372/surface-8-g-left-thumb.jpg",
                "v1768444379/surface-8-closeup-1-thumb-b.jpg",
                // "v1768444377/surface-8-closeup-2-thumb-b.jpg",
                "v1768444374/surface-8-closeup-3-thumb-b.jpg",
            ],

            highRes: {
                base: "v1761609058/surface-8-cropped-8.jpg",
                medium: "https://55gtw6fsesomiucf.public.blob.vercel-storage.com/composite/surface-8-cropped-19.jpg",
                ultra: "https://55gtw6fsesomiucf.public.blob.vercel-storage.com/composite/surface-8-cropped-60.jpg",
            },
        },
        category: "surfaces",
        available: false,
    },
    {
        id: 9,
        slug: "surface9",
        title: "Surface IX",
        year: "2023",
        medium: "Oil pastel on wood",
        dimensions: "65 × 85 cm",
        description:
            "A column of light rising through a black ruled field. One of four panels from 2023, Mars reduced almost to signal. Oil pastel on wood, 65 × 85 cm.",
        alt: "A pale column of copper rising through a black field, the whole panel ruled with fine horizontal lines.",
        maxZoom: 4.0,
        images: {
            main: "v1761674545/surface-9-main-7.jpg",
            scaleWide: "surface-9-scale-wide.jpg",
            cropped: "v1761674549/surface-9-cropped-8.jpg",
            croppedAlts: [],
            details: [
                "surface-9-scale-portrait.jpg",
                // "v1768444503/surface-9-g-left-24.jpg",
                "v1768444510/surface-9-closeup-1-24.jpg",
                "v1768444523/surface-9-closeup-2-24.jpg",
                "v1768444495/surface-9-closeup-3-24.jpg",
            ],
            detailsMedium: [
                "surface-9-scale-portrait.jpg",
                // "v1768444486/surface-9-g-left-16.jpg",
                "v1768444492/surface-9-closeup-1-16.jpg",
                "v1768444504/surface-9-closeup-2-16.jpg",
                "v1768444484/surface-9-closeup-3-16.jpg",
            ],
            detailsThumb: [
                "surface-9-scale-portrait.jpg",
                // "v1768444475/surface-9-g-left-thumb.jpg",
                "v1768444467/surface-9-closeup-1-thumb-b.jpg",
                "v1768444472/surface-9-closeup-2-thumb-b.jpg",
                "v1768444480/surface-9-closeup-3-thumb-b.jpg",
            ],
            highRes: {
                base: "v1761608539/surface-9-cropped-8.jpg",
                medium: "https://55gtw6fsesomiucf.public.blob.vercel-storage.com/composite/surface-9-cropped-18.jpg",
                ultra: "https://55gtw6fsesomiucf.public.blob.vercel-storage.com/composite/surface-9-cropped-33.jpg",
            },
        },
        category: "surfaces",
        available: true,
    },
    {
        id: 10,
        slug: "surface10",
        title: "Surface X",
        year: "2023",
        medium: "Oil pastel on wood",
        dimensions: "65 × 85 cm",
        description:
            "A dark void hangs in a copper sky above a low ridge, the ground worn back beneath it. One of four panels made in 2023. Oil pastel on wood, 65 × 85 cm.",
        alt: "A dark oval void in a copper sky above a low ridge of heavy dark relief, the surface flecked and worn back.",
        maxZoom: 4.0,
        images: {
            main: "v1761587833/surface-12-main-9.jpg",
            scaleWide: "surface-10-scale-wide.jpg",
            cropped: "v1761587835/surface-12-cropped-9.jpg",
            croppedAlts: [],
            details: [
                "surface-10-scale-portrait.jpg",
                "v1768444738/surface-12-closeup-1-24.jpg",
                "v1768444740/surface-12-closeup-2-24.jpg",
                "v1768444719/surface-12-closeup-3-24.jpg",
            ],
            detailsMedium: [
                "surface-10-scale-portrait.jpg",
                "v1768444727/surface-12-closeup-1-16.jpg",
                "v1768444720/surface-12-closeup-2-16.jpg",
                "v1768444723/surface-12-closeup-3-16.jpg",
            ],
            detailsThumb: [
                "surface-10-scale-portrait.jpg",
                "v1768444707/surface-12-closeup-1-thumb-b.jpg",
                "v1768444704/surface-12-closeup-2-thumb-b.jpg",
                "v1768444701/surface-12-closeup-3-thumb-b.jpg",
            ],
            highRes: {
                base: "v1761587835/surface-12-cropped-9.jpg",
                medium: "https://55gtw6fsesomiucf.public.blob.vercel-storage.com/composite/surface-12-cropped-19.jpg",
                ultra: "https://55gtw6fsesomiucf.public.blob.vercel-storage.com/composite/surface-12-cropped-32.jpg",
            },
        },
        category: "surfaces",
        available: true,
    },

    {
        id: 11,
        slug: "surface11",
        title: "Surface XI",
        year: "2023",
        medium: "Oil pastel on wood",
        dimensions: "65 × 85 cm",
        description:
            "Copper worked almost to a haze, the horizon nearly dissolved. The quietest of the four 2023 panels. Oil pastel on wood, 65 × 85 cm.",
        alt: "A copper field worked all over to a soft haze, dark relief gathering only across the lower corners.",
        maxZoom: 4.0,
        images: {
            main: "v1761587814/surface-11-main-8.jpg",
            scaleWide: "surface-11-scale-wide.jpg",
            cropped: "v1761587817/surface-11-cropped-10.jpg",
            croppedAlts: [],
            details: [
                "surface-11-scale-portrait.jpg",
                "v1768444652/surface-11-closeup-1-24.jpg",
                "v1768444643/surface-11-closeup-2-24.jpg",
                "v1768444658/surface-11-closeup-3-24.jpg",
            ],
            detailsMedium: [
                "surface-11-scale-portrait.jpg",
                "v1768444627/surface-11-closeup-1-16.jpg",
                "v1768444645/surface-11-closeup-2-16.jpg",
                "v1768444637/surface-11-closeup-3-16.jpg",
            ],
            detailsThumb: [
                "surface-11-scale-portrait.jpg",
                "v1768444615/surface-11-closeup-1-thumb-b.jpg",
                "v1768444618/surface-11-closeup-2-thumb-b.jpg",
                "v1768444620/surface-11-closeup-3-thumb-b.jpg",
            ],
            highRes: {
                base: "v1761587817/surface-11-cropped-10.jpg",
                medium: "https://55gtw6fsesomiucf.public.blob.vercel-storage.com/composite/surface-11-cropped-20.jpg",
                ultra: "https://55gtw6fsesomiucf.public.blob.vercel-storage.com/composite/surface-11-cropped-30.jpg",
            },
        },
        category: "surfaces",
        available: true,
    },
    {
        id: 12,
        slug: "surface12",
        title: "Surface XII",
        year: "2023",
        medium: "Oil pastel on wood",
        dimensions: "65 × 85 cm",
        description:
            "A single ridge crests through copper haze, the Martian landscape revealed by what has been removed. From the 2023 group. Oil pastel on wood, 65 × 85 cm.",
        alt: "A dark Martian ridge cresting across a copper ground, its slopes deeply grooved, the field above pale and hazy.",
        maxZoom: 4.0,
        images: {
            main: "v1761587791/surface-10-main-8.jpg",
            scaleWide: "surface-12-scale-wide.jpg",
            featured: "v1777992761/surface-12-main-wide-40.jpg",
            featuredMobile: "v1761587791/surface-10-main-8.jpg",
            cropped: "v1761587790/surface-10-cropped-10.jpg",
            croppedAlts: [],
            details: [
                "surface-12-scale-portrait.jpg",
                "v1768444576/surface-10-closeup-1-24.jpg",
                "v1768444576/surface-10-closeup-2-24.jpg",
                "v1768444572/surface-10-closeup-3-24.jpg",
            ],
            detailsMedium: [
                "surface-12-scale-portrait.jpg",
                "v1768444551/surface-10-closeup-1-16.jpg",
                "v1768444564/surface-10-closeup-2-16.jpg",
                "v1768444557/surface-10-closeup-3-16.jpg",
            ],
            detailsThumb: [
                "surface-12-scale-portrait.jpg",
                "v1768444535/surface-10-closeup-1-thumb-b.jpg",
                "v1768444544/surface-10-closeup-2-thumb-b.jpg",
                "v1768444541/surface-10-closeup-3-thumb-b.jpg",
            ],
            highRes: {
                base: "v1761587790/surface-10-cropped-10.jpg",
                medium: "https://55gtw6fsesomiucf.public.blob.vercel-storage.com/composite/surface-10-cropped-20.jpg",
                ultra: "https://55gtw6fsesomiucf.public.blob.vercel-storage.com/composite/surface-10-cropped-32.jpg",
            },
        },
        category: "surfaces",
        available: true,
    },
];

// Helper function to get artwork by slug
export const getArtworkBySlug = (slug: string): Artwork | undefined => {
    return artworks.find((artwork) => artwork.slug === slug);
};
