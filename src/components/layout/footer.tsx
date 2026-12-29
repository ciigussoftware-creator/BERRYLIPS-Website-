import Link from "next/link";
import { ArrowUpRight, Heart } from "lucide-react";
import { site, navigation } from "@/config/site";
import { Logo } from "@/components/shared/logo";
import Image from "@/components/ui/image";
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <p className="eyebrow">A little treat. A lovely day.</p>
            <h2>
              Stay sweet,
              <br />
              <em>berry sweet.</em>
            </h2>
          </div>
          <Link href="/menu" className="footer-round" aria-label="Explore our menu">
            <ArrowUpRight size={40} />
          </Link>
        </div>
        <div className="footer-main">
          <div className="footer-brand">
            <Logo light />
            <p>
              Strawberry-inspired treats.
              <br />
              Sweet little moments in Nugegoda.
            </p>
          </div>
          <nav aria-label="Footer navigation">
            {navigation.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="footer-contact">
            <p>{site.address}</p>
            <a href={site.phoneHref}>{site.phone}</a>
            {site.socials.map((s) => (
              <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer">
                {s.name} ↗
              </a>
            ))}
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {site.name} · Website concept
          </span>
          <span>
            Made with a little <Heart size={12} aria-label="love" /> by
            <a className="footer-credit" href={site.developer.url} target="_blank" rel="noopener">
              <Image src={site.developer.logo} alt="" width={22} height={24} />
              {site.developer.name}
            </a>
          </span>
        </div>
        <p className="footer-disclosure">
          {site.disclosure} No orders or payments are accepted through this site.
        </p>
      </div>
    </footer>
  );
}
