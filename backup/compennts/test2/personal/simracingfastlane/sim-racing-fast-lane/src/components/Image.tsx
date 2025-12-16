"use client";

import { CldImage } from "next-cloudinary";

export default function CloudinaryImage({
  publicId,
  alt,
  className,
}: {
  publicId: string;
  alt: string;
  className?: string;
}) {
  return (
    <CldImage
      loading="lazy"
      className={className}
      alt={alt}
      src={publicId}
      width="800"
      height="450"
      crop="fill"
      gravity="auto"
    />
  );
}
