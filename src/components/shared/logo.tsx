import Image from "@/components/ui/image";
import Link from "next/link";
import { site } from "@/config/site";
import { Berry } from "./berry";
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className={`logo ${light ? "logo-light" : ""}`} aria-label={`${site.name} home`}>
      {site.logo ? (
        <Image src={site.logo} alt={site.name} width={180} height={50} />
      ) : (
        <>
          <Berry />
          <span>
            {site.name}
            <span className="logo-caption">{site.tagline}</span>
          </span>
        </>
      )}
    </Link>
  );
}
