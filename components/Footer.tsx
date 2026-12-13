import Link from "next/link";
import type { SiteChrome } from "@/lib/chrome";
import type { Content } from "@/lib/content.en";
import type { Locale } from "@/lib/site";

export function Footer({ t, chrome }: { lang: Locale; t: Content; chrome: SiteChrome }) {
  const year = new Date().getFullYear();
  return (
    <footer className="footer on-dark">
      <div className="wrap">
        <div className="footer__grid">
          <div className="footer__brand">
            <div className="logo-chip"><img src="/photos/Logo_Gold_noBg.png" alt="Deco-Land" width={56} height={56} /></div>
            <p style={{ margin: 0, maxWidth: "36ch" }}>{t.footer.tagline}</p>
            <p style={{ margin: 0, color: "var(--on-dark-muted)", fontSize: 15 }}>{t.footer.group}</p>
            <span className="slash" aria-hidden />
          </div>
          <div>
            <h2>{t.footer.explore}</h2>
            <ul>
              {chrome.footer.map((item) => (
                <li key={item.href}>
                  {item.external ? <a href={item.href} rel="noopener">{item.label} ↗</a> : <Link href={item.href}>{item.label}</Link>}
                </li>
              ))}
              <li><a href={chrome.apoloUrl} rel="noopener">APOLO® ↗</a></li>
            </ul>
          </div>
          <div>
            <h2>{t.footer.reach}</h2>
            <ul>
              <li><a href={`tel:${chrome.phoneTel}`}>{chrome.phoneDisplay}</a></li>
              <li><a href={chrome.viber}>Viber</a></li>
              <li><a href={chrome.messenger} rel="noopener">Messenger</a></li>
              <li><a href={`mailto:${chrome.email}`}>{chrome.email}</a></li>
            </ul>
          </div>
          <div>
            <h2>{t.footer.addresses}</h2>
            <address>
              {chrome.places.map((p, i) => (
                <span key={i}><strong style={{ color: "var(--on-dark)", fontWeight: 500 }}>{p.label || p.name}</strong><br />{p.address}</span>
              ))}
            </address>
          </div>
        </div>
        <div className="footer__base">
          <span>© {year} {t.footer.rights}</span>
          <span>{t.footer.apoloNote}</span>
        </div>
      </div>
    </footer>
  );
}
