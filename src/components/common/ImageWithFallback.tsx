"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

import { cn } from "@/lib/utils";

const DEFAULT_FALLBACK_SRC = "/images/empty/placeholder.png";

type ImageSource = ImageProps["src"];

type ImageWithFallbackProps = Omit<
  ImageProps,
  "src" | "alt" | "onError" | "onLoad"
> & {
  src: ImageSource | null | undefined;
  alt: string;
  fallbackSrc?: ImageSource;
  onError?: ImageProps["onError"];
  onLoad?: ImageProps["onLoad"];
};

export default function ImageWithFallback({
  src,
  alt,
  fallbackSrc = DEFAULT_FALLBACK_SRC,
  className,
  onError,
  onLoad,
  ...props
}: ImageWithFallbackProps) {
  const resolvedSrc = src ?? fallbackSrc;

  return (
    <ImageWithFallbackSource
      key={getImageKey(resolvedSrc)}
      src={resolvedSrc}
      alt={alt}
      fallbackSrc={fallbackSrc}
      className={className}
      onError={onError}
      onLoad={onLoad}
      {...props}
    />
  );
}

type ImageWithFallbackSourceProps = Omit<
  ImageWithFallbackProps,
  "src"
> & {
  src: ImageSource;
};

function getImageKey(src: ImageSource) {
  if (typeof src === "string") return src;

  return "src" in src ? src.src : src.default.src;
}

function ImageWithFallbackSource({
  src,
  alt,
  fallbackSrc = DEFAULT_FALLBACK_SRC,
  className,
  onError,
  onLoad,
  ...props
}: ImageWithFallbackSourceProps) {
  const [imageSrc, setImageSrc] = useState<ImageSource>(src);
  const [hasImageError, setHasImageError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const isFillImage = props.fill === true;

  const handleLoad: NonNullable<ImageProps["onLoad"]> = (event) => {
    setIsLoaded(true);
    onLoad?.(event);
  };

  const handleError: NonNullable<ImageProps["onError"]> = (event) => {
    if (!hasImageError) {
      setImageSrc(fallbackSrc);
      setHasImageError(true);
      setIsLoaded(false);
    } else {
      setIsLoaded(true);
    }

    onError?.(event);
  };

  return (
    <>
      {isFillImage && !isLoaded && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 animate-pulse bg-gray-2"
        />
      )}
      <Image
        {...props}
        alt={alt}
        src={imageSrc}
        className={cn(
          "transition-opacity duration-300",
          className,
          isLoaded
            ? "opacity-100"
            : isFillImage
              ? "opacity-0"
              : "bg-gray-2 animate-pulse",
        )}
        onLoad={handleLoad}
        onError={handleError}
      />
    </>
  );
}
