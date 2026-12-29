"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ArrowUpRight } from "lucide-react";
import { navigation, site } from "@/config/site";
import { Logo } from "@/components/shared/logo";
import { Modal } from "@/components/ui/modal";
export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = usePathname();
  const home = path === "/";
  useEffect(() => {
    const update = () =>
      setScrolled(window.scrollY > (home ? Math.max(window.innerHeight - 160, 160) : 16));
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [home]);
  const order = site.orderUrl;
  return (
    <>
      <div className="concept-bar">
        A sweet little preview. <span>An unofficial {site.name} concept.</span>
      </div>
      <header
        className={`site-header ${home ? "site-header-home" : ""} ${scrolled ? "is-scrolled" : ""}`}
      >
        <div className="header-inner">
          <Logo light={home && !scrolled} />
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={path === link.href ? "page" : undefined}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            {order ? (
              <a className="header-cta" href={order} target="_blank" rel="noopener noreferrer">
                Order Online <ArrowUpRight size={15} />
              </a>
            ) : (
              <Link className="header-cta" href="/menu">
                {home ? "Explore menu" : "Something sweet?"} <ArrowUpRight size={15} />
              </Link>
            )}
            <button
              className="mobile-toggle icon-button"
              onClick={() => setOpen(true)}
              aria-label="Open navigation"
              aria-expanded={open}
              aria-haspopup="dialog"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>
      {open && (
        <Modal
          label="Mobile navigation"
          onClose={() => setOpen(false)}
          className="navigation-modal"
        >
          <p className="eyebrow">Your little sweet escape</p>
          <nav aria-label="Mobile navigation">
            {navigation.map((link, i) => (
              <Link
                href={link.href}
                key={link.href}
                onClick={() => setOpen(false)}
                aria-current={path === link.href ? "page" : undefined}
              >
                <span>0{i + 1}</span>
                {link.label}
                <ArrowUpRight size={24} />
              </Link>
            ))}
          </nav>
          <p className="small-copy">Strawberry daydreams, from Nugegoda.</p>
        </Modal>
      )}
    </>
  );
}
