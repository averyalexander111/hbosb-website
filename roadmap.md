# Roadmap

## Final icon and spacing tweaks (preview only)
- [x] Add matching blue Clock icon to Hours and increase phone reassurance/control separation; preserve text, links, and animation behavior
- [x] Verified 390/430/768/1280 spacing, matching icon, pause/play, reduced motion, screenshots, no overflow/runtime errors, and build OK; no live submissions or publication. Actual Safari/devices not tested.

## Final visual refinement (preview only)
- [x] Keep homepage social links in the footer only; preserve shared Contact section defaults on other pages
- [x] Place homepage reassurance directly below phone actions; preserve wording, benefit pills, and animation controls
- [x] Remove redundant Leads hero Contact note; preserve both buttons and approved terms
- [x] Checked 390/430/768/1280 layouts, above-fold reassurance, destinations, one homepage social set, animation pause/play, shared legal defaults, protected-source parity and build OK; no live submissions or publication. Actual Safari/devices and live delivery not tested.

## Mobile finishing polish (preview only)
- [x] Move phone back-to-top control into normal flow before footer; preserve floating desktop behavior
- [x] Make scrolled mobile navigation opaque on Home and Leads only; stack homepage benefit pills evenly and use outcome-focused follow-up wording
- [x] Shorten Leads opening paragraph, improve supporting contrast, and reduce phone top space; preserve destinations and commercial terms
- [x] Verified settled 390/430/768/1280 screenshots, opaque mobile header, non-overlapping phone return-to-top and desktop floating control, CTA links, hero pause/play and walkthrough; no overflow/runtime errors; protected source unchanged and build OK. No external calls or publication. Actual Safari/devices and live delivery not tested.

## Founder-approved client example and assessment UX (draft only)
- [x] Add anonymous client implementation after illustrative walkthrough; remove homepage-only technology carousel
- [x] Reorder mobile hero actions, replace duplicate/ROI hero actions with walkthrough secondary link, retain navigation
- [x] Add static example before assessment contact fields in reading order and beside form on desktop
- [x] Verified 390/1440 screenshots and reading/visual order, assessment/anchor links, ROI navigation, no duplicate hero action/carousel/overflow, pause/play and reduced-motion controls; build OK and protected source unchanged. No live submissions or publication; hosted preview and live delivery not tested.

## Main-page typography cleanup (preview only)
- [x] Balance headings and improve paragraph endings on Home, Leads, About, Contact, ROI, and Assessment only; preserve copy, layouts, and behavior
- [x] Verified six pages at 390/430/768/1024/1280/1440, reviewed screenshots, checked no overflow and Blog/legal exclusion; build OK, protected source unchanged, hero controls/walkthrough/empty contact validation passed with external calls blocked; not published

## Standard implementation and optional maintenance update (preview only)
- [x] Reconcile active offer copy, structured data, and calculator costs without changing workflows or other offers
- [x] Verify eight pricing/calculator rules, zero/optional-maintenance scenarios, rendered 390/1440 pages, unchanged formulas/links, and automatic production build; do not publish

## Homepage capability and example consolidation (preview only)
- [x] Streamline homepage capabilities, product introduction, and getting started; retain protected content and other routes
- [x] Verify rendered mobile/desktop order, links, motion, and overflow; confirm automatic build; do not publish

## Homepage illustrative walkthrough (preview only)
- [x] Add SystemWalkthroughSection after AILeadResponseSection; verify 390/890/1280; do not publish

## Organic hero mesh refinement (preview only)
- [x] Refine only the decorative network while preserving hero and /leads baseline
- [x] Verify geometry, pointer emphasis, lifecycle stopping, reduced motion, and responsive screenshots in Chromium and WebKit
- [x] Confirm isolated diff and successful automatic validation; do not publish

## Reduced-motion accessibility (preview only)
- [x] Restore app-wide motion and CSS safeguards and immediate visibility for AnimatedSection
- [x] Stop decorative hero loops and carousel auto-scroll under reduced motion only
- [x] Verify reduced-motion and normal-motion behavior in the preview
- [x] Do not publish or deploy

## Final homepage copy refinement (complete, preview only)
- [x] Update assessment, software, and security FAQ answers and matching structured data
- [x] Refine AI systems introduction and implementation assessment wording
- [x] Validate protected hero, motion, /leads, /roi, links, layouts, types, and production build
- [x] Do not publish or deploy

## Surgical restored-homepage reconciliation (complete, preview only)
- [x] Qualify approved homepage claims without changing structure, cards, or motion
- [x] Reconcile four-step implementation language and assessment-generated guidance
- [x] Remove Launchpad and SiteCare from active structured data
- [x] Validate protected /leads and /roi state, active legacy references, types, and preview
- [x] Do not publish or deploy

## AI Lead Conversion System offer update (complete, not published)
- [x] Rewrite /leads with approved 08 copy ($997 one-time, $1,497/mo)
- [x] Homepage alignment: HeartbeatHero, AILeadResponseSection, AISystemsSection, AIOperatingSystem, ResultsSection, FAQSection, ConnectSection
- [x] ROI calculator reconciliation (no presets, blank assumptions, $1,497/$997, no profit language)
- [x] Metadata: index.html title/OG/FAQ schema, public/llms.txt
- [x] Quality check: typecheck, lint, browser pass at 1280px and 390px
- [x] Not published this turn

## Flagged / blocked (needs 01)
- [ ] "Complimentary assessment · No commitment required" claims — unchanged. Locations: src/components/HeartbeatHero.tsx:164, src/components/FAQSection.tsx:12, index.html FAQ schema, public/llms.txt line 15, src/components/BaySignalSection.tsx:219 (unrouted), src/components/GrowthPlansSection.tsx:429 (unrouted), src/components/RevenueUnlockSection.tsx:23,32 (unrouted)
- [x] BaySignal / Launchpad / SiteCare OfferCatalog pricing removed from active index.html structured data
- [x] Assessment-result absolutes and immediate-response guidance requalified without changing scoring or submission behavior
- [ ] Unrouted legacy components still hold Core/Plus/Pro and $1,497 setup-fee language (GrowthPlansSection, BaySignalSection) — dead code, not served

## Production lead-routing cleanup (preview only, not published)
- [x] Remove the GoHighLevel tracking script from index.html
- [x] ContactForm: direct n8n webhook on both production hostnames regardless of pathname
- [x] Remove secondary Supabase edge-function submission from production branch (non-production fallback kept)
- [x] Validation: TypeScript, build, isolated diff, assessment files untouched

## AI Operating System heading alignment (preview only, not published)
- [x] Widen the centered heading wrapper to the card row width and drop forced desktop nowrap
- [x] Verify text-line centers over the card group at 390/890/1280/1600 on homepage and About
- [x] Confirm single source file, natural wrapping, no clipping or horizontal overflow, build OK

## Founder bio and credentials update (preview only, not published)
- [x] Replace the three founder biography paragraphs with founder-supplied copy
- [x] Add one secondary external text anchor to the capability statement
- [x] Replace the four mixed expertise cards with the three confirmed credentials and rebalance the grid
- [x] Verify 1440/390 rendering, link target/security/focus, and production build; do not publish

## Commercial alignment v0.2 working copy (preview only, not published)
- [x] H1 homepage: lead system teaser, capabilities title/row/contact prompt, three getting-started cards, two FAQ answers
- [x] L1 /leads: review CTA label, hero support line, scope paragraph, proposal and optional-support panels without prices, Investment and paid-pilot sections removed, closing pathway with Blueprint link, FAQ edits
- [x] H2 About paragraph; C1 Contact subtitle and assessment block replacing the calendar embed
- [x] R1 calculator: blank cost fields, "Not entered", net line only when an ongoing cost is supplied
- [x] M1 metadata: /leads description, ProfessionalService description, homepage-only FAQ markup, llms.txt
- [x] Checked in Chromium at 1280 and 390 with outside requests blocked; production build passed
- [ ] Founder review of the working copy before release
- [ ] Provider-side Cal.com event copy and duration (including legacy lead-system-install) not reviewed from the site

## Founder-approved Dec 24 commercial refinements (preview only)
- [x] Cohesive light homepage teaser, shorter assessment button labels, centered process CTA, contact-led alternative to public implementation booking
- [x] Verify rendered mobile/desktop visuals, CTA inventory, protected motion, mocked assessment/contact flows, build/type and isolated diff
- [ ] Founder review before operator release; no agent publication or provider changes

## Homepage lead-system teaser card (preview only, not published)
- [x] Wrap the AI Lead Conversion System teaser in a matching dark navy floating card with light text
- [x] Verify 430/768/1440 rendering, /leads link, walkthrough and hero control, no overflow; build OK; do not publish
