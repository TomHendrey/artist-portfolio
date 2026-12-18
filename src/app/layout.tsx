// src/app/layout.tsx
import "./globals.css";
import { Inter, Courier_Prime } from "next/font/google";
import Navigation from "@/components/Navigation";
import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { organizationJsonLd } from "@/lib/structuredData";

const inter = Inter({ subsets: ["latin"] });
const courierPrime = Courier_Prime({
    weight: ["400", "700"],
    subsets: ["latin"],
    variable: "--font-courier",
});

export const metadata: Metadata = {
    metadataBase: new URL("https://www.hendreykendallwhite.com"),
    title: {
        default: "Hendrey Kendall White — Contemporary Painting",
        template: "%s — Hendrey Kendall White",
    },
    description:
        "Hendrey Kendall White is a London studio founded by Thomas Hendrey and Kendall White, blending digital processes and traditional painting techniques.",
    alternates: {
        canonical: "/",
    },
    openGraph: {
        type: "website",
        siteName: "Hendrey Kendall White",
        title: "Hendrey Kendall White — Contemporary Painting",
        description:
            "London contemporary painting studio founded by Thomas Hendrey and Kendall White.",
        url: "https://www.hendreykendallwhite.com",
        images: [
            {
                url: "https://res.cloudinary.com/dutoeewfl/image/upload/w_1200,q_auto,f_jpg/v1797507267/surface-1-gallery-og.jpg",
                width: 1200,
                height: 630,
                alt: "Surface I installed in a gallery with a figure standing beside it, oil pastel on wood, 120 × 160 cm",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
    },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <body className={`${inter.className} ${courierPrime.variable} bg-neutral-50`}>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
                />
                <Navigation />
                <main className="min-h-screen">{children}</main>
                <Analytics />
            </body>
        </html>
    );
}
