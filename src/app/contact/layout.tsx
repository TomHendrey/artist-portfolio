import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact",
    description:
        "Contact Hendrey Kendall White studio in London for exhibition, commission, and acquisition enquiries.",
    alternates: { canonical: "/contact" },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
    return children;
}
