import type { SiteChrome } from "@/lib/chrome";
import type { Content } from "@/lib/content.en";
import { Chat, Mail, Phone, Viber } from "./Icons";

/** Sticky four-way contact bar on phones (hidden from 900px up). */
export function ContactBar({ t, chrome }: { t: Content; chrome: SiteChrome }) {
  return (
    <nav className="cbar" aria-label={t.contact.channelsTitle}>
      <a href={`tel:${chrome.phoneTel}`}><Phone />{t.contactBar.call}</a>
      <a href={chrome.viber}><Viber />{t.contactBar.viber}</a>
      <a href={chrome.messenger} rel="noopener"><Chat />{t.contactBar.messenger}</a>
      <a href={`mailto:${chrome.email}`}><Mail />{t.contactBar.email}</a>
    </nav>
  );
}
