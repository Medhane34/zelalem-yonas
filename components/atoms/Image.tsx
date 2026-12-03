// components/atoms/Image.tsx
"use client";
import Image from "next/image";

interface ImageAtomProps {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
  sizes?: string;
  quality?: number;
  placeholder?: "blur" | "empty";
  blurDataURL?: string;
}

export const ImageAtom = ({
  src,
  alt,
  fill = false,
  width,
  height,
  className = "",
  priority = false,
  sizes,
  quality = 85,
  // Use 'empty' by default because placeholder='blur' requires a static
  // image import or an explicit blurDataURL. Components can still pass
  // placeholder='blur' and a blurDataURL when they have one.
  placeholder = "empty",
  blurDataURL,
}: ImageAtomProps) => {
  // Handle missing src
  if (!src) {
    return (
      <div className={`bg-gray-200 dark:bg-gray-700 ${fill ? 'w-full h-full' : ''} ${className}`} />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      className={`
        ${fill ? 'object-cover' : ''}
        ${className}
      `.trim()}
      priority={priority}
      sizes={sizes}
      quality={quality}
      // Only set placeholder/blurDataURL if blur is explicitly requested
      // with a provided blurDataURL. This avoids the Next.js runtime error
      // when using string src values (public paths) without a blurDataURL.
      {...(placeholder === 'blur' && blurDataURL
        ? { placeholder: 'blur', blurDataURL }
        : { placeholder: 'empty' })}
      // Prevent Next.js optimization for external URLs
      unoptimized={src.startsWith("http")}
    />
  );
};