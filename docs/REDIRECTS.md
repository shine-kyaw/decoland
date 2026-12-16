# Old WordPress addresses → new site

When decolandgroup.com moves from the old WordPress site to this one, every address Google knew about is redirected to its closest new page. Search rankings and saved or shared links keep working. The rules live in `next.config.ts` (`legacy`).

- **Source:** the old site's own sitemaps (`decolandgroup.com/sitemap_index.xml`), collected on 16 Dec 2026: 69 addresses across pages, posts, shop products, categories and tags.
- **Redirect type:** permanent (308) once the CMS is on. While the site runs without the CMS, the fallbacks are temporary, so nothing wrong gets remembered.
- **Theme demo pages:** `portfolio-item/…` and `portfolio_entries/…` (Enfold's sample "lorem ipsum" pages) are deliberately left as "not found", so Google drops them.
- **Category links:** each old paper and stationery category page lands on its own section of the new page, for example `/paper/copy-paper/` → `/en/paper#copy-paper`.

## Test result (16 Dec 2026, local copy with the CMS on)

All 69 passed:
- 60 land on a working page.
- The 16 category links land on their exact section.
- The 9 demo pages return "not found", as intended.

Re-test after the domain switch: Google Search Console → Pages → "Not found (404)" should show only the demo pages.

```
ok  /csr_activities/                                           -> /en/news 
ok  /moment-with-next-generation/                              -> /en/news/moment-with-next-generation 
ok  /this-is-a-nice-post-2/                                    -> /en/news/this-is-a-nice-post-2 
ok  /piti-free-health-clanic/                                  -> /en/news/piti-free-health-clanic 
ok  /monthly-birthday-treatment-for-employee/                  -> /en/news/monthly-birthday-treatment-for-employee 
ok  /                                                          -> /en 
ok  /maintenance-mode/                                         -> /en 
ok  /cart/                                                     -> /en 
ok  /checkout/                                                 -> /en 
ok  /my-account/                                               -> /en 
ok  /paper/copy-paper/                                         -> /en/paper#copy-paper (section found)
ok  /paper/printing-papers/                                    -> /en/paper#printing-papers (section found)
ok  /paper/packaging_papers/                                   -> /en/paper#packaging-papers (section found)
ok  /services/disposable-items/                                -> /en/services 
ok  /services/packagingservices/                               -> /en/services 
ok  /paper/special-papers/                                     -> /en/paper#special-papers (section found)
ok  /paper/stationery-papers/                                  -> /en/paper#stationery-papers (section found)
ok  /services/                                                 -> /en/services 
ok  /services/printingservices/                                -> /en/services 
ok  /store/                                                    -> /en/products 
ok  /stationery/stationary-book/                               -> /en/stationery#books (section found)
ok  /stationery/stationary-envelope/                           -> /en/stationery#envelopes (section found)
ok  /stationery/stationary-filefolder/                         -> /en/stationery#file-folders (section found)
ok  /stationery/stationary-ledger/                             -> /en/stationery#ledgers (section found)
ok  /stationery/stationary-voucher/                            -> /en/stationery#vouchers (section found)
ok  /stationery/stationary-writinginstrument/                  -> /en/stationery#writing-instruments (section found)
ok  /stationery/stationary-othersupplies/                      -> /en/stationery#desk-office-supplies (section found)
ok  /stationery/                                               -> /en/stationery 
ok  /paper/                                                    -> /en/paper 
ok  /affiliated-companies/deco-tbsp-2/                         -> /en/group 
ok  /affiliated-companies/main-label-2/                        -> /en/group 
ok  /contact/                                                  -> /en/contact 
ok  /affiliated-companies/hitachi-elevator/                    -> /en/group 
ok  /privacy-policy/                                           -> /en/contact 
ok  /about-us/                                                 -> /en/about 
ok  /affiliated-companies/                                     -> /en/group 
ok  /store/                                                    -> /en/products 
ok  /store/stationary/book_st/chinese-book-10-x-13/            -> /en/products/chinese-book 
ok  /store/stationary/book_st/apolo-70-double-line/            -> /en/products/exercise-book-double-line 
ok  /store/stationary/book_st/apolo-60-double-line/            -> /en/products/exercise-book-double-line 
ok  /store/stationary/book_st/chinese-book-7-x-9/              -> /en/products/chinese-book 
ok  /store/stationary/book_st/chinese-book-12-x-16/            -> /en/products/chinese-book 
ok  /store/stationary/book_st/apolo-55-double-line/            -> /en/products/exercise-book-double-line 
ok  /store/stationary/writs-st/gel-pen/                        -> /en/products/gel-pen-a-101 
404 by design  /portfolio-item/vimeo-video/                               -> /portfolio-item/vimeo-video 
404 by design  /portfolio-item/portfolio-big/                             -> /portfolio-item/portfolio-big 
404 by design  /portfolio-item/lorem-ipsum/                               -> /portfolio-item/lorem-ipsum 
404 by design  /portfolio-item/slider-two-third/                          -> /portfolio-item/slider-two-third 
ok  /category/csr_act/                                         -> /en/news 
ok  /category/news/                                            -> /en/news 
ok  /category/uncategorised/                                   -> /en/news 
ok  /tag/apolo/                                                -> /en/news 
ok  /tag/apolo-decoland/                                       -> /en/news 
ok  /tag/apolo-decoland-paper/                                 -> /en/news 
ok  /tag/are/                                                  -> /en/news 
ok  /tag/decolandgroup/                                        -> /en/news 
ok  /tag/exercise-book/                                        -> /en/news 
ok  /tag/nice/                                                 -> /en/news 
ok  /tag/some/                                                 -> /en/news 
ok  /tag/tags/                                                 -> /en/news 
ok  /tag/these/                                                -> /en/news 
ok  /product-category/stationary/book_st/                      -> /en/stationery#books (section found)
ok  /product-category/stationary/                              -> /en/stationery 
ok  /product-category/stationary/writs-st/                     -> /en/stationery#writing-instruments (section found)
404 by design  /portfolio_entries/css/                                    -> /portfolio_entries/css 
404 by design  /portfolio_entries/html/                                   -> /portfolio_entries/html 
404 by design  /portfolio_entries/photography/                            -> /portfolio_entries/photography 
404 by design  /portfolio_entries/psd/                                    -> /portfolio_entries/psd 
404 by design  /portfolio_entries/video/                                  -> /portfolio_entries/video 
```
