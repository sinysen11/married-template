import Image from "next/image";
import type { Photo as PhotoType } from "@/types/wedding";
import { isSvg } from "@/lib/utils";

interface PhotoProps {
  photo: PhotoType;
  className?: string;
  sizes?: string;
  preload?: boolean;
  fill?: boolean;
}

/**
 * Thin wrapper around next/image. SVG placeholders are served as-is;
 * real photos (jpg/png/webp) are optimised automatically.
 */
export function Photo({ photo, className, sizes = "100vw", preload, fill }: PhotoProps) {
  const common = {
    src: photo.src,
    alt: photo.alt,
    className,
    sizes,
    preload,
    unoptimized: isSvg(photo.src),
  };
  return fill ? (
    <Image {...common} fill alt={photo.alt} />
  ) : (
    <Image {...common} alt={photo.alt} width={photo.width} height={photo.height} />
  );
}
