# Hashir Nihal - professional portfolio

A dark-first, responsive portfolio covering enterprise frontend development, AI innovation, design systems, UX engineering, leadership, and recognition.

The engineering-studio visual direction combines warm graphite and mint, editorial typography, an original full-colour portrait composition, and custom SVG project illustrations. Illustrations are decorative concepts, not product screenshots. Keyboard-accessible project shortcuts provide a quick route to selected work. The redesign preserves the optimized profile copy, case studies, evidence, and search metadata.

**Live:** https://muhammed-hashir-nihal-portfolio.netlify.app/

## Architecture

The existing vanilla HTML/CSS/JavaScript architecture is preserved. A small Node.js build generates static HTML from reusable templates and one public content source. There is no client-side framework, runtime package dependency, database, or server-side service.

- [content/portfolio.mjs](content/portfolio.mjs): editable public profile, project descriptions, skills, timeline, awards, and resume content.
- [scripts/components.mjs](scripts/components.mjs): reusable templates and page rendering.
- [scripts/build.mjs](scripts/build.mjs): static pages, responsive WebP portraits, social image, two-page PDF resume, sitemap, and CSP headers.
- [public/styles.css](public/styles.css): responsive components and dark/light theme tokens.
- [public/app.js](public/app.js): progressive enhancements, demo filtering, tabs, recognition dialogs, clipboard handling, and resume downloads.
- [public/theme.js](public/theme.js): early theme restoration to avoid a theme flash.
- [tests](tests): content validation and Playwright browser/accessibility regression tests.

Build-only dependencies: Sharp for images and PDFKit for the resume. Playwright, axe, and PDF.js are development/testing tools. Content and case studies remain accessible without JavaScript.

## Setup and preview

Use Node.js 22.13 or later (required by the PDF-content checks).

```powershell
npm ci
npm run build
npm run dev
```

Open `http://127.0.0.1:4186`. The preview binds to loopback only.

For another port:

```powershell
$env:PORT = "4187"
npm run dev
```

Re-run `npm run build` after editing content or templates. Refresh the browser after CSS/JavaScript changes. Generated HTML is output, not the editing source.

## Editing content

Update [content/portfolio.mjs](content/portfolio.mjs), then build.

Six selected projects have a problem, role, engineering approach, result, and optional public evidence links. Additional experience uses concise summaries. Stable route IDs preserve existing bookmarks while visible enterprise titles use general descriptions. Use HTTPS evidence links only. Do not add inferred metrics, historical decisions, or release-completion claims.

The home page has five main sections: About, Work, Experience (including recognition), Skills, and Contact. Six selected projects are expanded on desktop; mobile starts with three and a native disclosure for the other three. More experience links five approved projects (`highlighted` in the content source); the remaining contributions keep their summaries as compact, unlinked entries. Existing project URLs and sitemap entries remain available. Without JavaScript, all six selected cards remain visible. Skills and timeline tabs wrap on mobile and support arrow keys, Home, and End.

The `/demo/` page is an original, interactive component dashboard with explicitly fictional data, search, a status filter, and empty-state recovery. It is not an ABB interface. All rows remain readable without JavaScript.

### Photos and evidence

The portrait is sourced from Hashir's original portfolio. Replace [public/assets/hashir.jpg](public/assets/hashir.jpg) with an authorized photo and rebuild; 480px and 960px WebP variants are generated automatically.

The hero displays the full name above the ABB role. The portrait retains its original colors, without a grayscale filter or darkening overlay.

Recognition includes authentic Pinnacle Innovation, Rising Star, and Accelerator certificates, plus team appreciation, sourced from Hashir's LinkedIn posts with his permission. Awards without images remain text-only; no empty photo placeholders are rendered. To add an approved photograph:

1. Put the optimized image in `public/assets`.
2. Set the award's `photo` to a root-relative asset path such as `/assets/pinnacle-photo.webp`.
3. Provide `photoAlt`, an accurate `caption`, an HTTPS `source` post, and a concise `resumeLabel`.
4. Rebuild and check the gallery and dialog on mobile.

Diagrams are labeled concept maps. The public UI pattern lab is independent of the enterprise work. The tree-cutting research case study links to its DOI; the title and authors were checked against Crossref publication metadata. Its GitHub repository contains only an overview, so it is not advertised as inspectable source code.

### Logo and browser icons

The custom H monogram uses a geometric letterform with a lime diagonal detail. The header, footer, and browser tab share [public/favicon.svg](public/favicon.svg), with no font dependency. The build generates a 32px PNG favicon fallback and a 180px Apple touch icon from that same artwork. All pages use versioned icon URLs to refresh previously cached browser icons; increment the `v` value in the shared template when replacing the artwork.

### Resume

The build creates [public/assets/Hashir-Nihal-Resume.pdf](public/assets/Hashir-Nihal-Resume.pdf) and a readable `/resume/` page from the same public profile. This is a new portfolio-generated resume, not a copy of the old Google Drive document. Public contact information is limited to email and LinkedIn, as requested.

Edit the `resume`, `skills`, `awards`, and `foundations` exports to update it. The hero offers a visible "Read resume online" alternative alongside the PDF download. Both formats use the full name. Tests parse the actual PDF, require two readable pages without clipped text, and compare career dates, highlights, awards, publication, and education against the site content. Check the rendered PDF after substantial changes.

## Public disclosure and content accuracy

The 2026 professional content was supplied by Hashir. Earlier employment, education, and academic projects came from the existing portfolio and LinkedIn. Neither the site nor its tooling independently certifies awards or achievements.

The public version intentionally excludes internal endpoints, installation/configuration instructions, support mailboxes, private repository identifiers, sensitive component/field names, scan-level compliance findings, initiative numbers, framework upgrade versions, and proprietary security architecture. Do not add private code, customer data, tokens, internal screenshots, or unapproved documentation to this repository or its publish directory.

Arcadia MCP and Design2Code MCP remain separate initiatives. Application modernization is described as staged work without exposing framework-version details. Do not infer measured outcomes from expected benefits or claim formal accessibility conformance from automated tests.

Reconfirm employer approval before adding more detailed enterprise material. This is a personal portfolio, not an official ABB site.

## Validation

```powershell
npx playwright install chromium
npm run verify
```

`verify` runs the build, JavaScript/content checks, and browser tests. Tests cover desktop/mobile selected-work disclosures, the pattern lab, genuine recognition images and source links, dark/light themes, keyboard tabs, dialogs/focus return, PDF downloads, failure states, no-JavaScript fallback, page routes, overflow, readable labels, portrait/badge separation, and automated WCAG A/AA checks. The mobile homepage test also caps its initial document height at 10,000px at a 390px viewport.

Automated accessibility checks are useful regression protection, not a complete conformance audit. Manually review focus visibility, readable content, assistive technology behavior, and newly added assets.

The browser tests start and stop their own preview on port 4186. Stop a manually started preview on that port before running them. Tests do not reuse an unknown existing process.

## Search, GEO, and AEO

The homepage and `/profile/` use connected `Person`, `ProfilePage`, and `WebSite` JSON-LD with stable entity IDs, the full name, LinkedIn/GitHub identity links, skills, education, and verified awards. Other routes use page-specific `WebPage` data; case studies cite their public evidence. Canonical URLs, full-name titles, Open Graph/Twitter previews, and the generated sitemap support conventional discovery.

The linked profile page provides short, visible answers with sources, rendered without JavaScript. Edit `profile.bio` and `profileAnswers` in [content/portfolio.mjs](content/portfolio.mjs) when facts change. Keep answers consistent with the case studies and original public evidence; do not invent metrics or qualifications.

`llms.txt` is an optional, generated plain-text source index, not an established ranking signal or a substitute for crawlable HTML. The existing `robots.txt` wildcard policy is unchanged: it allows search crawlers, including Googlebot, Bingbot, and OAI-SearchBot. This update does not change GPTBot/training crawler permissions. The error page is marked `noindex` and excluded from the sitemap.

These changes cannot guarantee indexing, AI citations, rankings, or rich results. Google does not require special AI-search markup; no FAQ rich-result eligibility is claimed. References: [Google AI search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), [ProfilePage documentation](https://developers.google.com/search/docs/appearance/structured-data/profile-page), and [OpenAI crawler documentation](https://developers.openai.com/api/docs/bots).

After verifying site ownership, submit `https://muhammed-hashir-nihal-portfolio.netlify.app/sitemap.xml` through Google Search Console and Bing Webmaster Tools, and inspect the homepage and `/profile/`. Submission is an owner-account step, not performed by this build. Keep the same public name and portfolio link on LinkedIn and GitHub. Do not claim indexing before checking those services.

The homepage emits Google's and Bing's public ownership-verification meta tags from [scripts/components.mjs](scripts/components.mjs). Keep them in place after verification so rebuilds preserve ownership. These tags are intentionally public; authentication tokens, passwords, and recovery codes must never be published.

Submission status on 28 December 2026:
- Google Search Console: ownership verified; `/sitemap.xml` accepted with **Success** and 27 discovered pages. The homepage was not yet indexed; a separate manual indexing request hit Google's daily quota. Retry that request after the quota resets, not repeatedly on the same day.
- Bing Webmaster Tools: ownership verified directly by HTML tag, without granting Search Console access. Sitemap submission returned HTTP 500 ("An unexpected error occurred on the server side") on the initial attempt and one retry after refreshing. Retry submission later; it is not confirmed submitted.
- The sitemap remains publicly accessible and advertised in `robots.txt`. Discovery and submission do not guarantee indexing or rankings.

## Deployment

[netlify.toml](netlify.toml) runs `npm run build` and publishes only `public`. Headers are generated into `public/_headers`, including hash-based JSON-LD CSP permissions. There are no external font or analytics requests.

Existing Netlify site ID: `0d40efcb-526b-40b7-8099-6489742a4ef4`.

```powershell
npm run verify
npx netlify-cli login
npx netlify-cli deploy --dir public --no-build --site 0d40efcb-526b-40b7-8099-6489742a4ef4
# Check the draft, then deliberately publish:
npx netlify-cli deploy --dir public --no-build --prod --site 0d40efcb-526b-40b7-8099-6489742a4ef4
```

The explicit site ID prevents accidental creation of a different portfolio URL. Netlify retains prior deployments for rollback. Keep authentication in the CLI's credential store, never in source files.

On a managed network that requires system certificate trust, Node supports `$env:NODE_USE_SYSTEM_CA = "1"`. Do not disable TLS validation.

## Contact and privacy

Email links open the visitor's email application; LinkedIn links open the public profile. No phone number, contact form, analytics, visitor database, or tracking cookie is published. The only stored browser preference is the selected theme. Clipboard or storage failures are surfaced to the visitor.
