import React from "react";

export type FocalPoint = { x: number; y: number }; // normalized 0..1

interface ImageSlotProps extends React.HTMLAttributes<HTMLDivElement> {
  src: string;
  src2x?: string;
  alt?: string;
  focalPoint?: FocalPoint; // maps to object-position
  containerClassName?: string;
  imgClassName?: string;
  sizes?: string; // e.g., "100vw"
}

export function ImageSlot({
  src,
  src2x,
  alt = "",
  focalPoint,
  containerClassName,
  imgClassName,
  sizes = "100vw",
  ...rest
}: ImageSlotProps) {
  const objectPosition = focalPoint
    ? `${Math.round(focalPoint.x * 100)}% ${Math.round(focalPoint.y * 100)}%`
    : "50% 50%";

  const srcSet = src2x ? `${src} 1x, ${src2x} 2x` : undefined;

  return (
    <div className={containerClassName} {...rest}>
      {/* Use <img> with srcSet; <picture> can be added if multiple formats */}
      <img
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        className={`block w-full h-full object-cover ${imgClassName ?? ""}`}
        style={{ objectPosition }}
        loading="lazy"
      />
    </div>
  );
}

