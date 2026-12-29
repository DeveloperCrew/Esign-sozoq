import Image from "next/image";
import { BRAND_NAME } from "@/lib/brand";

export function Logo() {
  return (
    <Image
      src="/sozoq.png"
      alt={BRAND_NAME}
      width={12770}
      height={3553}
      sizes="92px"
      loading="eager"
      className="site-wordmark"
    />
  );
}
