import Image from "next/image";
import { keepWords } from "@/components/keep-words";
import { PhotoCredit } from "@/components/photo-credit";
import { imageDims } from "@/lib/site";

/** ภาพประกอบในบทความ — ลอยขวาบนจอกว้าง เต็มความกว้างบนมือถือ พร้อมคำบรรยายและเครดิต */
export function Figure({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  const dims = imageDims(src);
  if (!dims) throw new Error(`Missing image dimensions: ${src}`);
  return (
    <figure className="my-6 text-sm leading-normal text-muted-foreground sm:float-right sm:clear-right sm:mt-1.5 sm:mb-5 sm:ml-8 sm:w-72">
      <Image
        src={src}
        alt={alt}
        width={dims.w}
        height={dims.h}
        sizes="(max-width: 640px) 100vw, 288px"
        className="h-auto w-full"
      />
      <figcaption className="pt-2">
        {keepWords(caption)}
        <PhotoCredit src={src} />
      </figcaption>
    </figure>
  );
}
