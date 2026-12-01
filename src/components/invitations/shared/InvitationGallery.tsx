"use client";

import { useState } from "react";
import Image from "next/image";
import { Expand, X } from "lucide-react";
import { resolveMediaUrl, type MediaAsset } from "@/lib/media/cloudinary";
import { cn } from "@/lib/utils";

interface InvitationGalleryProps {
  images: MediaAsset[];
  fallbackTitle: string;
  frameClass?: string;
  square?: boolean;
}

export function InvitationGallery({
  images,
  fallbackTitle,
  frameClass = "border border-black/10 bg-white",
  square = false,
}: InvitationGalleryProps) {
  const [selected, setSelected] = useState<MediaAsset | null>(null);

  return (
    <>
      <div className="grid grid-cols-2 gap-3 @[560px]:grid-cols-3 @[560px]:gap-4">
        {images.map((img) => {
          const src = resolveMediaUrl(img, { width: 700 });
          return (
            <button
              key={img.id}
              type="button"
              onClick={() => setSelected(img)}
              aria-label={`Ampliar ${img.alt || fallbackTitle}`}
              className={cn(
                "group relative aspect-[3/4] w-full overflow-hidden text-left focus:outline-none",
                !square && "rounded-2xl",
                frameClass,
              )}
            >
              <Image
                src={src}
                alt={img.alt || fallbackTitle}
                fill
                sizes="(max-width: 640px) 46vw, 240px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white opacity-90 backdrop-blur-sm">
                <Expand className="h-3.5 w-3.5" />
              </span>
            </button>
          );
        })}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-black"
          >
            <button
              type="button"
              aria-label="Cerrar imagen"
              onClick={() => setSelected(null)}
              className="absolute top-3 right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white hover:bg-black"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="relative aspect-[3/4] w-full">
              <Image
                src={resolveMediaUrl(selected, { width: 1200 })}
                alt={selected.alt || fallbackTitle}
                fill
                sizes="(max-width: 640px) 95vw, 512px"
                className="object-contain"
              />
            </div>
            {selected.alt && (
              <p className="bg-black/80 px-4 py-3 text-center text-xs text-white/80">
                {selected.alt}
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
