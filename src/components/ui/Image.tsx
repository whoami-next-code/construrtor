"use client";

import NextImage, { type ImageProps as NextImageProps } from "next/image";
import { forwardRef, type Ref } from "react";
import { cn } from "@/lib/utils";

export interface OptimizedImageProps
  extends Omit<NextImageProps, "alt" | "src" | "objectFit" | "objectPosition"> {
  src: string;
  alt: string;
  priority?: boolean;
  fill?: boolean;
  sizes?: string;
  className?: string;
  aspectRatio?: string;
  objectFit?: "cover" | "contain" | "fill" | "none" | "scale-down";
  objectPosition?: string;
}

const blurDataURL =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";

const OptimizedImage = forwardRef<HTMLImageElement, OptimizedImageProps>(
  (
    {
      src,
      alt,
      priority = false,
      fill = false,
      sizes = "100vw",
      className,
      aspectRatio,
      objectFit = "cover",
      objectPosition = "center",
      width,
      height,
      ...props
    },
    ref
  ) => {
    const wrapperStyles = cn(
      "relative overflow-hidden",
      aspectRatio && `aspect-[${aspectRatio}]`,
      className
    );

    const imageStyles = cn(
      "transition-transform duration-image-zoom ease-image-zoom",
      objectFit === "cover" && "object-cover",
      objectFit === "contain" && "object-contain",
      objectFit === "fill" && "object-fill",
      `object-[${objectPosition}]`
    );

    if (fill) {
      return (
        <div
          className={cn(wrapperStyles, "absolute inset-0 h-full w-full")}
          ref={ref as Ref<HTMLDivElement>}
        >
          <NextImage
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes={sizes}
            className={imageStyles}
            placeholder="blur"
            blurDataURL={blurDataURL}
            {...props}
          />
        </div>
      );
    }

    return (
      <NextImage
        ref={ref}
        src={src}
        alt={alt}
        width={typeof width === "number" ? width : Number(width) || 1200}
        height={typeof height === "number" ? height : Number(height) || 800}
        priority={priority}
        sizes={sizes}
        className={cn(imageStyles, className)}
        placeholder="blur"
        blurDataURL={blurDataURL}
        {...props}
      />
    );
  }
);

OptimizedImage.displayName = "OptimizedImage";

export { OptimizedImage };
