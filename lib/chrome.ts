/*
  The site's "chrome": header menu, footer links and contact details, shared by
  every page.

  With the CMS on, these come from the admin: Settings → Menus (header and
  footer links) and Settings → Site settings (phone, Viber, email, Messenger,
  addresses, APOLO shop link). An empty menu, or a blank field, falls back to
  the built-in values below, so the header and footer can never go empty.
*/

import type { Content } from "./content.en";
import { getNavigation, getSettings } from "./cms";
import { isCmsEnabled } from "./payload";
import { APOLO_URL, CONTACT, hrefFor, type Locale } from "./site";

export type NavItem = { label: string; href: string; external: boolean };
export type Place = { label: string; name: string; address: string };
export type SiteChrome = {
  header: NavItem[];
  footer: NavItem[];
  phoneDisplay: string;
  phoneTel: string;
  email: string;
  viber: string;
  messenger: string;
  apoloUrl: string;
  places: Place[];
  showChat: boolean;
};

type Any = Record<string, unknown>;
const str = (v: unknown) => (typeof v === "string" && v.trim() ? v.trim() : "");

const BUILT_IN_LINKS = ["about", "paper", "stationery", "services", "group", "contact"] as const;
// Pages that exist only with the CMS on (they list jobs and files from it).
const CMS_LINKS = {
  en: { careers: "Careers", downloads: "Downloads" },
  my: { careers: "အလုပ်အကိုင်များ", downloads: "ဒေါင်းလုဒ်များ" },
} as const;

/** "/paper" → "/en/paper"; full addresses (https:, mailto:, tel:) stay as they are. */
export function toHref(url: string, lang: Locale): NavItem["href"] {
  const u = url.trim();
  if (/^(https?:|mailto:|tel:|viber:)/i.test(u)) return u;
  const path = `/${u.replace(/^\/+/, "")}`.replace(/\/+$/, "");
  if (/^\/(en|my)(\/|$)/.test(path)) return path;
  return `/${lang}${path === "/" ? "" : path}`;
}

function menu(rows: unknown, lang: Locale): NavItem[] {
  if (!Array.isArray(rows)) return [];
  return rows
    .map((r) => r as Any)
    .filter((r) => str(r.label) && str(r.url))
    .map((r) => {
      const href = toHref(str(r.url), lang);
      return { label: str(r.label), href, external: /^https?:/i.test(href) };
    });
}

export async function getChrome(lang: Locale, t: Content): Promise<SiteChrome> {
  const cms = isCmsEnabled();
  const [nav, settings] = cms
    ? ((await Promise.all([getNavigation(lang), getSettings(lang)])) as [Any | null, Any | null])
    : [null, null];

  const builtIn = BUILT_IN_LINKS.map((k) => ({ label: t.nav[k], href: hrefFor(lang, k), external: false }));
  const header = menu(nav?.header, lang);
  const footer = menu(nav?.footer, lang);
  const extra = cms
    ? (["careers", "downloads"] as const).map((k) => ({ label: CMS_LINKS[lang][k], href: hrefFor(lang, k), external: false }))
    : [];

  const phone = str(settings?.phone);
  const viberDigits = str(settings?.viber).replace(/\D/g, "");
  const places = (Array.isArray(settings?.addresses) ? (settings.addresses as Any[]) : [])
    .map((a) => ({ label: str(a.label), name: str(a.name), address: str(a.address) }))
    .filter((a) => a.name || a.address);

  return {
    header: header.length ? header : builtIn,
    // Built-in footer: the main pages, then Careers and Downloads (CMS only), Contact last.
    footer: footer.length ? footer : [...builtIn.slice(0, -1), ...extra, builtIn[builtIn.length - 1]],
    phoneDisplay: phone || CONTACT.phoneDisplay,
    phoneTel: phone ? `+${phone.replace(/\D/g, "")}` : CONTACT.phoneTel,
    email: str(settings?.email) || CONTACT.email,
    viber: viberDigits ? `viber://chat?number=%2B${viberDigits}` : CONTACT.viber,
    messenger: str(settings?.messenger) || CONTACT.messenger,
    apoloUrl: str(settings?.apoloShopUrl) || APOLO_URL,
    places: places.length
      ? places
      : [
          { label: t.about.hq.label, name: t.about.hq.name, address: t.about.hq.address },
          { label: t.about.showroom.label, name: t.about.showroom.name, address: t.about.showroom.address },
        ],
    showChat: settings?.showChatButton !== false,
  };
}
