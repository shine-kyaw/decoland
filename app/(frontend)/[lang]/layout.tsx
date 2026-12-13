import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Archivo, Instrument_Sans, IBM_Plex_Mono, Noto_Sans_Myanmar } from "next/font/google";
import "../globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactBar } from "@/components/ContactBar";
import { Reveal } from "@/components/Reveal";
import { ChatButton } from "@/components/ChatButton";
import { PageViewBeacon } from "@/components/PageViewBeacon";
import { isCmsEnabled } from "@/lib/payload";
import { getChrome } from "@/lib/chrome";
import { getContent } from "@/lib/dict";
import { LOCALES, SITE_URL, isLocale } from "@/lib/site";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });
const instrument = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument", display: "swap" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex-mono", display: "swap" });
const notoMy = Noto_Sans_Myanmar({ subsets: ["myanmar"], weight: ["400", "600"], variable: "--font-noto-my", display: "swap", preload: false });

export const dynamicParams = false;
export const generateStaticParams = () => LOCALES.map((lang) => ({ lang }));

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: { icon: "/photos/Logo_Gold_noBg.png", apple: "/photos/Logo_Gold_noBg.png" },
};
export const viewport: Viewport = { themeColor: "#f6f4ee" };

export default async function LangLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getContent(lang);

  // Menus and contact details: from the admin when the CMS is on, built-in otherwise.
  const chrome = await getChrome(lang, t);

  const org = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Deco-Land Co., Ltd.",
    url: SITE_URL,
    logo: `${SITE_URL}/photos/Logo_Gold_noBg.png`,
    foundingDate: "1997",
    email: chrome.email,
    telephone: chrome.phoneTel,
    address: {
      "@type": "PostalAddress",
      streetAddress: "No.3 (C1 & 2), Ward (9), U Tun Nyo Street, Hlaing Thar Yar Industrial Zone (6)",
      addressLocality: "Hlaing Thar Yar Township, Yangon",
      addressCountry: "MM",
    },
  };

  return (
    // suppressHydrationWarning: the inline script below adds the "js" class
    // before React hydrates, which is intentional.
    <html lang={lang} suppressHydrationWarning className={`${archivo.variable} ${instrument.variable} ${plexMono.variable} ${notoMy.variable}`}>
      <head>
        {/* Marks JS as running so [data-reveal] content may start hidden. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
      </head>
      <body>
        <a className="skip" href="#main">{t.nav.skip}</a>
        <Header lang={lang} t={t} chrome={chrome} />
        <main id="main">{children}</main>
        <Footer lang={lang} t={t} chrome={chrome} />
        <ContactBar t={t} chrome={chrome} />
        {chrome.showChat && <ChatButton lang={lang} messenger={chrome.messenger} viber={chrome.viber} />}
        <Reveal />
        {/* Visit counter only runs when the CMS (and its database) is on. */}
        {isCmsEnabled() && <PageViewBeacon />}
      </body>
    </html>
  );
}
