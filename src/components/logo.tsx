import Image from "next/image";

export function Logo({ className = "h-10 w-auto" }: { className?: string }) {
  return (
    <Image
      src="/images/LOGOOOOOOOOOOOOOO-1.png"
      alt="PT. Anis Export Indonesia"
      width={1024}
      height={427}
      priority
      className={className}
      style={{ objectFit: "contain", objectPosition: "left center" }}
    />
  );
}
