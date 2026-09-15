import Image from "next/image";
import { cn } from "@/lib/utils";
import type { SiteImage } from "@/lib/content";

export function ThemedImage({
  image,
  priority = false,
  sizes = "(min-width: 768px) 50vw, 100vw",
  className,
  imageClassName,
}: {
  image: SiteImage;
  priority?: boolean;
  sizes?: string;
  className?: string;
  imageClassName?: string;
}) {
  const base = cn("h-full w-full object-cover", imageClassName);

  return (
    <div className={cn("relative overflow-hidden", className)}>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        priority={priority}
        sizes={sizes}
        className={cn(base, image.srcLight && "light:hidden")}
      />
      {image.srcLight && (
        <Image
          src={image.srcLight}
          alt={image.alt}
          width={image.width}
          height={image.height}
          priority={priority}
          sizes={sizes}
          className={cn(base, "hidden light:block")}
        />
      )}
    </div>
  );
}
