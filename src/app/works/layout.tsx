import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Surfaces",
    description:
        "Explore the Surfaces painting series by Hendrey Kendall White — layered acrylic, oil pastel, and mixed media works on wood.",
    alternates: { canonical: "/works" },
};

export default function WorksLayout({ children }: { children: React.ReactNode }) {
    return children;
}
