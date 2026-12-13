import type { Content } from "@/lib/content.en";
import { CONTACT } from "@/lib/site";

const str = (v: unknown) => (typeof v === "string" && v.trim() ? v.trim() : "");

/**
 * Four equal contact routes: phone, Viber, Messenger, email. Pass the CMS
 * site settings (from a page-builder block) to use what staff entered in
 * Settings → Site settings; blank fields fall back to the built-in details.
 */
export function Channels({ t, settings }: { t: Content; settings?: Record<string, unknown> | null }) {
  const c = t.contact.channels;
  const phone = str(settings?.phone) || CONTACT.phoneDisplay;
  const tel = str(settings?.phone) ? `+${phone.replace(/\D/g, "")}` : CONTACT.phoneTel;
  const viberDigits = str(settings?.viber).replace(/\D/g, "");
  const viber = viberDigits ? `viber://chat?number=%2B${viberDigits}` : CONTACT.viber;
  const email = str(settings?.email) || CONTACT.email;
  const items = [
    { k: c.call, v: phone, href: `tel:${tel}` },
    { k: c.viber, v: viberDigits ? `+${viberDigits}` : phone, href: viber },
    { k: c.messenger, v: "Apolo Stationery", href: str(settings?.messenger) || CONTACT.messenger, external: true },
    { k: c.email, v: email, href: `mailto:${email}` },
  ];
  return (
    <div className="channels">
      {items.map((i) => (
        <a key={i.k} className="channel" href={i.href} rel={i.external ? "noopener" : undefined}>
          <span className="channel__k">{i.k}</span>
          <span className="channel__v">{i.v}</span>
        </a>
      ))}
    </div>
  );
}
