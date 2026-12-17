import type { Metadata } from "next";

export const metadata: Metadata = {
    title: {
        default: "Surfaces — Hendrey Kendall White",
        template: "%s — Hendrey Kendall White",
    },
    description:
        "Twelve paintings in oil pastel and mixed media on wood by Hendrey Kendall White, made between 2019 and 2025, each a study from the surface of Mars.",
    alternates: { canonical: "/works" },
};

export default function WorksLayout({ children }: { children: React.ReactNode }) {
    return children;
}
