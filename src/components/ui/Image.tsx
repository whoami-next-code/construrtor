"use client";

import Image from "next/image";
import { type ImgHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface OptimizedImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt"> {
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
          ref={ref as React.Ref<HTMLDivElement>}
        >
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes={sizes}
            className={imageStyles}
            placeholder="blur"
            blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
            {...props}
          />
        </div>
      );
    }

    return (
      <Image
        ref={ref}
        src={src}
        alt={alt}
        priority={priority}
        sizes={sizes}
        className={cn(imageStyles, className)}
        placeholder="blur"
        blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
        {...props}
      />
    );
  }
);

OptimizedImage.displayName = "OptimizedImage";

export { OptimizedImage };