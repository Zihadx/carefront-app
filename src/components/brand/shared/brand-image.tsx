"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";
import type { MediaAsset } from "@/config/homepage-media";

/**
 * Lazy-loaded, intentionally-cropped photograph. If the remote URL fails
 * (blocked, moved, offline), a branded gradient is shown instead — never a
 * broken-image icon.
 */
export function BrandImage({
  asset,
  width = 1200,
  className,
  imgClassName,
  priority = false,
  sizes,
  children,
}: {
  asset: MediaAsset;
  width?: number;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  sizes?: string;
  children?: React.ReactNode;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={cn("relative overflow-hidden bg-[var(--img-fallback,#173d35)]", className)}>
      {!failed && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={asset.src(width)}
          srcSet={`${asset.src(Math.round(width / 2))} ${Math.round(width / 2)}w, ${asset.src(width)} ${width}w`}
          sizes={sizes ?? "(min-width: 1024px) 50vw, 100vw"}
          alt={asset.alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : "auto"}
          onError={() => {
            if (process.env.NODE_ENV !== "production") console.warn("[BrandImage] failed to load", asset.src(width));
            setFailed(true);
          }}
          style={{ objectPosition: asset.position }}
          className={cn("absolute inset-0 size-full object-cover text-transparent", imgClassName)}
        />
      )}
      {failed && (
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 90% at 30% 20%, var(--img-fallback-a,#2a5a4e) 0%, var(--img-fallback,#173d35) 60%, #0b1c18 100%)",
          }}
        />
      )}
      {children}
    </div>
  );
}
