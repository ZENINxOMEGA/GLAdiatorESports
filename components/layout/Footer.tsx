import Link from "next/link";
import Brand, { pages } from "./Brand";
import { SITE_CONSTANTS } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="end">
      <div className="wrap">
        <Brand />
        <nav aria-label="Footer">
          {pages.map(({ name, href }) => (
            <Link key={href} href={href}>
              {name}
            </Link>
          ))}
        </nav>
        <div className="social">
          <a href={SITE_CONSTANTS.INSTAGRAM_URL}>Instagram ↗</a>
          <a href={SITE_CONSTANTS.DISCORD_URL}>Discord ↗</a>
        </div>
        <div className="credits">
          <span>© {new Date().getFullYear()} GLAdiator Esports</span>
          <span>GLA University, Mathura</span>
        </div>
      </div>
    </footer>
  );
}
