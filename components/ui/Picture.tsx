import Image from "next/image";
import type { ImageRef } from "@/content/types";

type Props = {
  image: ImageRef;
  className?: string;
  /** Pirmojo ekrano vaizdai įkeliami iš karto. */
  eager?: boolean;
  sizes?: string;
};

export function Picture({ image, className, eager, sizes }: Props) {
  return (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      quality={85}
      className={className}
      sizes={sizes ?? `(max-width: 767px) 100vw, ${image.width}px`}
      {...(eager && { loading: "eager" as const, fetchPriority: "high" as const })}
    />
  );
}
