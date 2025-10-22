"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { Image as ImageIcon } from "lucide-react";

type Props = {
  image?: string;
  images?: string[];
  title: string;
  className?: string;
};

export default function ProductGallery({
  image,
  images,
  title,
  className,
}: Props) {
  const list = useMemo(() => {
    const arr = Array.isArray(images) ? images.filter(Boolean) : [];
    if (image && !arr.includes(image)) arr.unshift(image);
    return arr;
  }, [image, images]);

  const [active, setActive] = useState(0);

  const main = list[active] || image || "";

  return (
    <div className={className}>
      <div className="relative w-full aspect-square rounded-2xl overflow-hidden border border-emerald-100 bg-emerald-50">
        {main ? (
          <Image
            src={main}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <ImageIcon className="w-20 h-20 text-emerald-300" />
          </div>
        )}
      </div>

      {/* thumbnails */}
      {list.length > 1 && (
        <div className="mt-3 grid grid-cols-4 sm:grid-cols-6 gap-2">
          {list.map((src, i) => (
            <button
              key={`${src}-${i}`}
              onClick={() => setActive(i)}
              className={`relative aspect-square rounded-xl overflow-hidden border ${
                i === active
                  ? "border-emerald-500 ring-2 ring-emerald-300"
                  : "border-emerald-100 hover:border-emerald-300"
              }`}
              aria-label={`Preview ${i + 1}`}
            >
              <Image
                src={src}
                alt={`${title} thumbnail ${i + 1}`}
                fill
                sizes="120px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
