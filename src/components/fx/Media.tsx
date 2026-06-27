"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

type MediaProps = Omit<ImageProps, "src" | "alt"> & {
  src: string;
  alt: string;
  /** wrapper className when used with fill */
  wrapperClassName?: string;
};

/**
 * Image wrapper that never shows a broken state: if the remote source
 * fails to load it falls back to a branded charcoal/steel gradient with a
 * blueprint grid, keeping the layout intact in any network condition.
 */
export default function Media({
  src,
  alt,
  className,
  wrapperClassName,
  fill,
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority,
  ...rest
}: MediaProps) {
  const [failed, setFailed] = useState(false);

  if (fill) {
    return (
      <span className={cn("absolute inset-0 block overflow-hidden", wrapperClassName)}>
        {failed ? (
          <span className="absolute inset-0 bg-gradient-to-br from-charcoal-2 via-charcoal-3 to-steel-deep blueprint-grid" />
        ) : (
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            onError={() => setFailed(true)}
            className={cn("object-cover", className)}
            {...rest}
          />
        )}
      </span>
    );
  }

  if (failed) {
    return (
      <span
        className={cn(
          "block bg-gradient-to-br from-charcoal-2 via-charcoal-3 to-steel-deep blueprint-grid",
          className,
        )}
        aria-label={alt}
        role="img"
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      sizes={sizes}
      priority={priority}
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  );
}
