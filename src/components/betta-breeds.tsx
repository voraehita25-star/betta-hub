import type { ReactNode } from "react";
import Image from "next/image";
import { PhotoCredit } from "@/components/photo-credit";

/** หัวข้อย่อยของทรงหางหนึ่งแบบ: ภาพถ่ายพร้อมเครดิตด้านซ้าย คำอธิบายด้านขวา */
export function Breed({
  id,
  name,
  image,
  imageAlt,
  children,
}: {
  id: string;
  name: string;
  image: string;
  imageAlt: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className="clear-both border-t border-border py-6 sm:grid sm:grid-cols-[15rem_minmax(0,1fr)] sm:gap-7"
    >
      <figure className="mb-4 sm:mb-0">
        <Image
          src={image}
          alt={imageAlt}
          width={480}
          height={360}
          sizes="(max-width: 640px) 100vw, 240px"
          className="aspect-[4/3] w-full object-cover"
        />
        <figcaption className="pt-1.5">
          <PhotoCredit src={image} />
        </figcaption>
      </figure>
      <div className="space-y-3">
        <h3 id={id} className="mt-0!">
          {name}
        </h3>
        {children}
      </div>
    </section>
  );
}
