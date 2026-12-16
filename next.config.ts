import type { NextConfig } from "next";
import { withPayload } from "@payloadcms/next/withPayload";

/*
  Old WordPress addresses (decolandgroup.com, Enfold + WooCommerce, 2018–2025)
  → their new homes, so links and search results keep working after the domain
  moves here. Source list: the old site's sitemaps (sitemap_index.xml),
  checked 16 Dec 2026. The old site had no language prefix, so everything lands
  on /en; the language switch is one click from there.

  News, product and category pages only exist with the CMS on, so without it
  those addresses fall back to the nearest built-in page. Theme demo pages
  (portfolio-item, portfolio_entries) are left to 404: they were never real
  content, and a 404 tells search engines to drop them.
*/
const cms = Boolean(process.env.DATABASE_URL);
const products = (slug = "") => (cms ? `/en/products${slug ? `/${slug}` : ""}` : "/en/stationery");
const news = (slug = "") => (cms ? `/en/news${slug ? `/${slug}` : ""}` : "/en/about");

const legacy: Array<[string, string]> = [
  // Pages
  ["/about-us", "/en/about"],
  ["/contact", "/en/contact"],
  ["/affiliated-companies", "/en/group"],
  ["/affiliated-companies/:slug*", "/en/group"],
  // No privacy page yet (Aster drafts it, Deco-Land approves); until then, contact.
  ["/privacy-policy", "/en/contact"],
  ["/maintenance-mode", "/en"],

  // Paper: each old sub-page → its category row on the Paper page
  ["/paper/copy-paper", "/en/paper#copy-paper"],
  ["/paper/printing-papers", "/en/paper#printing-papers"],
  ["/paper/packaging_papers", "/en/paper#packaging-papers"],
  ["/paper/special-papers", "/en/paper#special-papers"],
  ["/paper/stationery-papers", "/en/paper#stationery-papers"],
  ["/paper", "/en/paper"],
  ["/paper/:slug*", "/en/paper"],

  // Stationery: each old sub-page → its category row on the Stationery page
  ["/stationery/stationary-book", "/en/stationery#books"],
  ["/stationery/stationary-ledger", "/en/stationery#ledgers"],
  ["/stationery/stationary-voucher", "/en/stationery#vouchers"],
  ["/stationery/stationary-envelope", "/en/stationery#envelopes"],
  ["/stationery/stationary-filefolder", "/en/stationery#file-folders"],
  ["/stationery/stationary-writinginstrument", "/en/stationery#writing-instruments"],
  ["/stationery/stationary-othersupplies", "/en/stationery#desk-office-supplies"],
  ["/stationery", "/en/stationery"],
  ["/stationery/:slug*", "/en/stationery"],

  // Services (printing, packaging, disposable cups and bowls are all on one page now)
  ["/services", "/en/services"],
  ["/services/:slug*", "/en/services"],

  // Old WooCommerce shop: products → the matching catalogue item, the rest → catalogue
  ["/store/stationary/book_st/chinese-book-:size", products("chinese-book")],
  ["/store/stationary/book_st/apolo-:n-double-line", products("exercise-book-double-line")],
  ["/store/stationary/writs-st/gel-pen", products("gel-pen-a-101")],
  ["/store", products()],
  ["/store/:path*", products()],
  ["/product-category/stationary/book_st", "/en/stationery#books"],
  ["/product-category/stationary/writs-st", "/en/stationery#writing-instruments"],
  ["/product-category/:path*", "/en/stationery"],
  ["/cart", "/en"],
  ["/checkout", "/en"],
  ["/my-account", "/en"],

  // News & CSR posts (migrated with the same addresses), categories and tags
  ["/moment-with-next-generation", news("moment-with-next-generation")],
  ["/piti-free-health-clanic", news("piti-free-health-clanic")],
  ["/monthly-birthday-treatment-for-employee", news("monthly-birthday-treatment-for-employee")],
  ["/this-is-a-nice-post-2", news("this-is-a-nice-post-2")],
  ["/csr_activities", news()],
  ["/csr_activities/:slug*", news()],
  ["/category/:slug*", news()],
  ["/tag/:slug*", news()],
  ["/feed", news()],
];

const config: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/", destination: "/en", permanent: false },
      // Permanent (308) only once the CMS is on, i.e. with the final targets; the
      // fallbacks are temporary so browsers and search engines never keep them.
      ...legacy.map(([source, destination]) => ({ source, destination, permanent: cms })),
    ];
  },
};

// Payload wraps the config to mount the admin (/admin) and its API (/api).
export default withPayload(config, { devBundleServerPackages: false });
