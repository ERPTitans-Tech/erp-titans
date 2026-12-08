# ERP Titans SEO Plan
*Goal: rank as the leading Odoo partner for Calgary, and be found across Canada and the USA (TX, CA, MT, NY, FL, AZ and beyond).*
*Last updated: December 8, 2026*

---

## 0. Status right now (Nov 23, 2026) and why the site isn't showing yet

- **Google has indexed only 4 pages, and they're the old versions** (crawled ~5 days ago with the old titles). None of the new SEO work (titles, Calgary page, location and service pages) has been crawled yet, so it cannot rank yet.
- **Fix:** submit the site to Google Search Console and request indexing (section 3, "Do today"). Without this, Google may take weeks to discover the new pages on its own.
- **"odoo implementation" with no location** is one of the most competitive Odoo searches in North America: odoo.com itself, large Gold partners and directories hold those spots. Realistic path: win the specific searches first (Calgary, Alberta, "Odoo rescue", "QuickBooks to Odoo Canada", cannabis ERP), then climb the broad terms as reviews, links and listings build up.
- **Domains:** two regional sites from one codebase. **https://erptitans.ca is the Canadian site (en-CA)** and **https://erptitans.com is the US / international site (en-US, default)**. Each is canonical to itself and lists the other as an hreflang alternate, so Google shows .ca to Canadian searchers and .com elsewhere, without treating them as duplicates. Each domain has its own sitemap and robots.txt. www.erptitans.com redirects to erptitans.com.
- **Location wording:** the website names only Calgary, Alberta. erptitans.ca shows Calgary (Canadian flag); erptitans.com shows Calgary, Canada plus "United States" (US flag) to signal US presence without naming a US city or office. Structured data lists the Calgary address only.
- **Odoo partner listing:** naming the cannabis client there is fine (confirmed); only the ERP Titans website keeps the client anonymous.

---

## 1. Reality check: how rankings work

No one can guarantee the #1 position. Google decides. Local results are based on three things:

- **Relevance:** how well your website and Google Business Profile match the search. *The website work below covers this.*
- **Distance:** how close you are to the searcher. Calgary searches favour a verified Calgary business.
- **Prominence:** how well-known and trusted you are: reviews, review score, links, articles and directory listings across the web. *This is mostly off-site work you need to do (section 3).*

**What ranks today for "Odoo partner Calgary":** mostly odoo.com partner directory listings, Clutch, GoodFirms and ERPResearch profiles, and dedicated Calgary landing pages. Competitors with Gold status and many references rank on that prominence, not on their websites alone.

**Rule:** never name competitors or make unprovable "best" / "#1" claims on the website. That creates advertising-law risk and costs buyers' trust. Win with proof: case studies, reviews, certifications.

---

## 2. Done on the website (November 2026)

### Technical foundation
- Keyword-focused title and description on every page (e.g. homepage: "Odoo Partner in Calgary, Canada & USA").
- Two regional sites: erptitans.ca (en-CA) and erptitans.com (en-US), each self-canonical with hreflang alternates; per-domain sitemaps.
- Structured data (schema.org): ERP Titans as a ProfessionalService in Calgary, AB; Service, FAQPage and Breadcrumb data on every location and service page.
- Auto-generated `sitemap.xml` and `robots.txt`; default social-share image (LinkedIn, Facebook, X previews).
- Homepage line: "Official Odoo Ready Partner · Calgary, Alberta · Serving Canada & USA".

### Location pages (each with genuinely local content: tax setup in Odoo, time zone, regulators, industries, cities, FAQs)
| Page | URL |
|---|---|
| Calgary (priority) | /odoo-partner-calgary |
| Alberta | /odoo-implementation-alberta |
| British Columbia | /erp-consulting-british-columbia |
| Canada | /odoo-partner-canada |
| USA | /odoo-partner-usa |
| Texas | /odoo-partner-texas |
| California | /odoo-partner-california |
| Montana | /odoo-partner-montana |
| New York | /odoo-partner-new-york |
| Florida | /odoo-partner-florida |
| Arizona | /odoo-partner-arizona |
| Hub | /locations |

### Service pages (what people search besides location)
| Search intent | URL |
|---|---|
| Fix a failed / stalled Odoo implementation (our differentiator) | /odoo-rescue |
| Odoo implementation | /odoo-implementation |
| Migration from QuickBooks / Sage / NetSuite, Odoo upgrades | /odoo-migration |
| Customization & development | /odoo-customization |
| Integrations (Shopify, ShipStation, Power BI, APIs) | /odoo-integration |
| Support & managed services | /odoo-support |

### Internal linking
Footer links to every service and location page; location pages link to all services; industry pages link to Calgary/Canada/USA; service pillars link to their pages.

---

## 3. Your action list (off-site: needed to rank first)

### Do today (30 minutes)
- [x] **Google Search Console:** (done Nov 23, 2026: sitemap resubmitted, first indexing requests sent) go to search.google.com/search-console → *Add property* → **Domain** → `erptitans.com`. Verify with the DNS TXT record (add it in Hostinger → Domains → DNS). Then:
  - *Sitemaps* → submit `https://erptitans.com/sitemap.xml`.
  - *URL Inspection* → paste each priority URL → **Request indexing**: `/`, `/odoo-partner-calgary`, `/odoo-implementation`, `/odoo-rescue`, `/odoo-partner-canada`, `/odoo-partner-usa`, `/odoo`, `/services`.
- [x] **Add erptitans.ca as a second Search Console property** (done Nov 23, 2026) (Domain property, DNS TXT record in Cloudflare) and submit `https://erptitans.ca/sitemap.xml`. Request indexing for the .ca home and `/odoo-partner-calgary`.
- [x] **Cloudflare: redirect www.erptitans.ca → erptitans.ca** (done and tested Nov 23, 2026) (stays on .ca). Cloudflare currently forwards www.erptitans.ca to the server as erptitans.com, so the site can't tell it's the Canadian address. In Cloudflare → erptitans.ca → Rules → Redirect Rules → Create rule: when *Hostname equals www.erptitans.ca*, dynamic redirect to `concat("https://erptitans.ca", http.request.uri.path)`, status 301, preserve query string → Deploy.
- [ ] **Bing Webmaster Tools:** *Import from Google Search Console* (Bing also powers Copilot and parts of ChatGPT search).

### Next few days
- [ ] Finish indexing requests (daily limit ~10): remaining .ca pages, then state, industry and service pages.
- [ ] Check Sitemaps for both properties: status Success, ~30 discovered pages each.

### Do this week
- [ ] **Keep business details consistent:** same business name, city and phone on the website, Google Business Profile and directories (Calgary).
- [ ] **Odoo partner portal:** make sure the description mentions Calgary and that you serve Canada and the USA, and links to the website.
- [ ] **Google Business Profile:** create and verify "ERP Titans" at the official address. Primary category: *Software company* (or *Business management consultant*). Add services (Odoo implementation, migration, support, rescue), service areas (Calgary, Alberta, Canada, USA), hours, real team/office photos, and the website link. **Single biggest factor for Calgary searches.** Create a profile only for the Calgary office: Google's rules don't allow profiles for virtual offices, and a profile found to be at a virtual address can be suspended.

### Do this month
- [ ] **Directory profiles with reviews:** Clutch, GoodFirms, ERPResearch, ERP Pilot, LinkedIn company page. Same name, address, phone everywhere.
- [ ] **Reviews:** ask every satisfied client for a Google review mentioning "Odoo" and "Calgary". Aim for 2–4 per month, steadily. Reply to every review.
- [ ] **Odoo certifications:** get consultants certified on the current Odoo version. Certifications + references move you from Ready → Silver → Gold, which ranks higher in Odoo's directory.
- [ ] **Hostinger CDN AI-crawler setting:** currently blocks GPTBot, ClaudeBot, Google-Extended, etc. Decide whether you want to be visible in AI assistants; if yes, turn the block off.
- [ ] **Optional, faster visibility:** a small Google Ads campaign on "odoo partner calgary" / "odoo implementation canada" gets you on page one immediately while organic rankings build.

### Ongoing (monthly maintenance, ~4–6 hours)
- [ ] Publish **one new piece of proof** per month: a case study (anonymized is fine) or an expert article, e.g. "How to recover a failed Odoo implementation", "QuickBooks to Odoo migration checklist for Canadian businesses", "Odoo for cannabis: COA and CTLS reporting".
- [ ] Earn links: Calgary Chamber of Commerce, Calgary Economic Development, industry associations, guest articles, podcast/webinar appearances, Odoo events.
- [ ] Post updates on Google Business Profile (case studies, events).
- [ ] Check Search Console monthly: which queries you appear for, click-through rate, pages with errors.
- [ ] Refresh location and service pages once a year (tax rates, Odoo versions, new FAQs).

---

## 4. KPIs to track monthly
| Metric | Where |
|---|---|
| Pages indexed (should reach ~35) | Search Console → Pages |
| Impressions & clicks for "odoo partner calgary", "odoo implementation canada", "odoo consultant", "odoo rescue", "fix odoo implementation" | Search Console → Performance |
| Average position for priority queries | Search Console |
| Google reviews count & average rating | Google Business Profile |
| GBP calls, website clicks, direction requests | Google Business Profile → Performance |
| Contact-form leads by landing page | Website analytics |

**Expect:** new pages indexed within days to two weeks after Search Console submission; first ranking movement in 4–8 weeks; competitive Calgary rankings typically take 3–6 months of steady reviews, listings and content; broad terms like "odoo implementation" take longer.

---

## 5. Open items to confirm
- Street address and phone for each office, if they can be public (then added to the website and structured data).
- Next.js security update (Hostinger pull request #1): applied on main on Nov 23, 2026 (Next.js 16.4.1, nodemailer 9.1.1). The pull request can be closed.

---

## 6. Update: December 8, 2026

### Where we stand
- Searches like "Odoo implementation partner Canada" are dominated by Odoo's own partner directory (odoo.com/partners/...), where Gold partners and other Calgary Ready partners appear. Our ERPResearch profile shows up for "ERP Titans"; our own pages are not yet ranking for the broad terms.
- **Biggest single lever off-site: the ERP Titans page in Odoo's partner directory** (references, description, certifications, partner level).

### Done on the website today
- **Insights hub** (/insights) with four expert guides, each with Article, FAQ and Breadcrumb structured data and links into services and case studies:
  - /insights/odoo-implementation-guide (targets "Odoo implementation", "Odoo implementation cost/timeline", "Odoo partner Canada/USA")
  - /insights/fix-failed-odoo-implementation (targets "failed Odoo implementation", "Odoo rescue", "change Odoo partner")
  - /insights/quickbooks-to-odoo-migration (targets "QuickBooks to Odoo", GST/HST, US sales tax)
  - /insights/odoo-for-manufacturing (targets "Odoo manufacturing", "Odoo MRP", batch yield, costing)
- "Insights" in the main menu and footer; every service page links to its matching guide; guides added to both sitemaps.
- Herbal products manufacturer case study published, with its own share image; Case Studies menu now lists every published case study automatically.
- Organization structured data: phone (+1-587-577-8497) and ERPResearch profile added.
- /llms.txt added to help AI assistants describe ERP Titans accurately.
- IndexNow set up (key file at /1e812f4d09746fd2cf0ed339b9a94aa0.txt); all 36 URLs on both domains submitted to Bing/IndexNow today.

### Your next actions (in order of impact)
- [ ] **Odoo partner directory page:** add both case studies as references (cannabis client may be named there; herbal client only with permission), write a description mentioning Calgary, Canada, USA, Odoo implementation and rescue, and link to erptitans.com. Push consultant certifications on the current Odoo version to move from Ready toward Silver.
- [ ] **Google Business Profile:** record the verification video (Google Maps app → ERP Titans Inc → Get verified). Unverified profiles don't show in local results.
- [ ] **Search Console (both properties):** request indexing for /insights, the four guides and /case-studies/herbal-products-manufacturer.
- [ ] **Bing Webmaster Tools:** import from Google Search Console.
- [ ] **Reviews:** ask both case study clients for a Google review mentioning Odoo.
- [ ] **Directory profiles:** Clutch and GoodFirms, with the same name, phone and address as everywhere else.
- [ ] **LinkedIn:** share each new guide and case study (drives early traffic and links).

### Ongoing (I keep doing this each time we work on the site)
- One new guide or case study per month, each targeting a specific search.
- Keep titles, descriptions, structured data, sitemaps and internal links current on every new page.
- Re-submit new and changed URLs to IndexNow after each deploy.

### Scheduled SEO tasks (set up December 8, 2026; run in the cloud, results pushed to the owner's phone)
| Task | When (Calgary time) | What it does | Changes the live site? |
|---|---|---|---|
| ERP Titans SEO health check | Every 6 hours (about 5:15 am, 11:15 am, 5:15 pm, 11:15 pm) | Checks sitemaps, robots.txt and key pages on both domains for errors, missing titles/descriptions or accidental noindex | No, report only |
| ERP Titans daily ranking watch | Daily, 4:41 pm | Searches 11 target queries, logs where ERP Titans appears in docs/seo-rank-log.md on the `seo-reports` branch, suggests the best content opportunity and off-site actions | No (logs to a separate branch) |
| ERP Titans weekly SEO guide draft | Mondays, 1:23 pm | Researches and writes one new Insights guide, opens a pull request for approval | No, nothing goes live until the owner approves |

### Direction from the owner (December 8, 2026): the USA is the main target market
- erptitans.com is the primary site and leads with the USA; erptitans.ca keeps leading with Calgary and Canada. Both keep being optimized continuously.
- erptitans.com homepage title is now "Odoo Implementation Partner for US & Canadian Businesses", with a US-first description.
- New US state pages (genuinely local: tax structure, time zone, industries, cities, FAQs): Illinois, Georgia, Washington, Colorado, Ohio, Pennsylvania (now 12 US state pages plus the USA hub). Added to structured data, the sitemap, the locations hub and the footer, and submitted to IndexNow.
- Scheduled tasks updated: the ranking watch tracks 15 US searches first and 3 Canadian ones; the weekly task alternates between new guides, new US state pages and on-page fixes, US first, always as a pull request for approval.
- Next US state pages queued for the weekly task: North Carolina, Michigan, New Jersey, Utah, Tennessee, Wisconsin, Minnesota, Oregon.
- Off-site for the US: mention US coverage on the Odoo partner directory page and ERPResearch profile; ask US clients for reviews; consider US-focused directories (Clutch US).

---

## 7. Update: December 8, 2026 (evening): erptitans.ca Search Console coverage

### What the erptitans.ca Pages report showed (export of Dec 8)
- 13 indexed, 34 not indexed. Not-indexed jumped from 8 to 34 on Nov 23 (Google read the full sitemap); indexed has only grown 11 → 13 since. Impressions 0–6 a day.
- 22 **Discovered – currently not indexed**: Google knows the URLs but hasn't fetched them. Normal for a new, lightly linked domain; fixed mainly by links from other sites and by not asking Google to crawl pages it doesn't need.
- 3 **Duplicate, Google chose different canonical**: .ca and .com pages with near-identical text; Google folds the .ca copy into .com.
- 5 page with redirect, 2 duplicate without user-selected canonical, 1 not found (404), 1 crawled – not indexed. The redirects are expected (http/www/old case-study URLs).

### Fixed on the website
- **Each location page now belongs to one domain.** US state pages and the USA hub are canonical on erptitans.com only; Calgary, Alberta, British Columbia and Canada pages are canonical on erptitans.ca only. The copy on the other domain still works for visitors but points its canonical (and its structured data) at the owning domain, and is left out of that domain's sitemap. Shared pages (home, services, guides, case studies, industries) stay as .ca/.com pairs with hreflang.
- Result: the erptitans.ca sitemap goes from 42 to 29 URLs (all genuinely Canadian or shared), erptitans.com from 42 to 38. Google stops being asked to index 13 US pages on .ca that it would never show there, which removes the "chose different canonical" conflict and frees crawl for the pages that matter.
- **Sitemap last-modified dates** now show the deploy date instead of the time of each request (a date that changes on every fetch is ignored by Google).

### Your Search Console steps after this goes live
- [ ] Both properties → Sitemaps → open the sitemap → it should show 29 (.ca) / 38 (.com) URLs. No need to resubmit unless it shows an error.
- [ ] erptitans.ca → URL Inspection → Request indexing (a few a day): /odoo-partner-calgary, /odoo-partner-canada, /odoo-implementation-alberta, /industries/cannabis, /case-studies/top-tier-cannabis-brand, /odoo-rescue, /insights/fix-failed-odoo-implementation.
- [ ] erptitans.com → same for /odoo-partner-usa, /odoo-partner-texas, /odoo-partner-california, /odoo-partner-florida, /odoo-partner-new-york, /odoo-rescue, /insights/quickbooks-to-odoo-migration.
- [ ] Pages report → "Duplicate, Google chose different canonical" → **Validate fix** (about a week after deploy).
- [ ] Export the URL lists behind "Not found (404)" and "Duplicate without user-selected canonical" (click the row → Export) so the exact pages can be checked.
- [ ] Export the erptitans.com Pages report too (primary market).
