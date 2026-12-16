"use client";

export default function cloudinaryLoader({
    src,
    width,
    quality,
}: {
    src: string;
    width: number;
    quality?: number;
}) {
    if (!src.includes("res.cloudinary.com")) return src;

    const transforms = `w_${width},c_limit,q_${quality ?? 90},f_auto`;
    return src.replace(/\/image\/upload\/(?:[^/]+\/)?(v\d+\/)/, `/image/upload/${transforms}/$1`);
}
