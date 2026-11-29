"use client";

import Image from "next/image";
import { useSiteContent } from "@/components/site-content-provider";

export function Logo({ className = "h-10 w-auto" }: { className?: string }) {
  const { brand } = useSiteContent();

  if (!brand.logo) {
    return <span className={className}>{brand.shortName}</span>;
  }

  return (
    <Image
      src={brand.logo}
      alt={brand.name}
      width={1024}
      height={427}
      priority
      className={className}
      style={{ objectFit: "contain", objectPosition: "left center" }}
    />
  );
}
