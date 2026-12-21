import Link from "next/link";
import Image from "next/image";

export const pages = [
  "Home",
  "Teams",
  "Events",
  "News",
  "Gallery",
  "About",
  "Sponsors",
  "Contact",
].map((name) => ({ name, href: name === "Home" ? "/" : "/" + name.toLowerCase() }));

export default function Brand() {
  return (
    <Link className="brand" href="/" aria-label="GLAdiator Esports home">
      <Image src="/crest.svg" width={44} height={48} alt="" unoptimized />
      <span>
        GLAdiator<small>Esports</small>
      </span>
    </Link>
  );
}
