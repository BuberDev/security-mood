import Image from "next/image";

import { getPublicImageSize } from "@/lib/public-image";

type ArticleImageProps = {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
};

export function ArticleImage({ src, alt, sizes, priority = false, className }: ArticleImageProps) {
  const { width, height } = getPublicImageSize(src);

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      priority={priority}
      fetchPriority={priority ? "high" : undefined}
      className={className ?? "h-auto w-full"}
    />
  );
}
