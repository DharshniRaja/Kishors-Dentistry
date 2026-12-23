# Website Accuracy and Improvement Guide

This guide captures the implementation decisions and reference measurements gathered while recreating Dr. Kishor's Dentistry and its Kids Zone page. Use it as the working brief for future visual and structural improvements.

## Goal

Recreate the reference site as a responsive, maintainable React website—not just a desktop screenshot. Match the reference's content, section order, images, typography, spacing, backgrounds, behavior, and mobile layouts while preserving working homepage behavior.

## Current project structure

- `src/App.jsx` and `src/App.css` contain the main homepage.
- `src/KidsZone.jsx` and `src/KidsZone.css` contain the Kids Zone page.
- `src/Invisalign.jsx` and `src/Invisalign.css` contain the Invisalign page.
- `src/AwardsAchievements.jsx` and `src/AwardsAchievements.css` contain the awards and achievements page.
- `src/SiteHeader.jsx` and `src/SiteHeader.css` provide the shared clinic-contact strip, appointment button, and two-logo navigation template used by every route.
- `src/main.jsx` selects the page from the current pathname. `/kids-zone/`, `/invisalign/`, and `/awards-achievements/` render their dedicated pages; other paths render the homepage.
- `src/assets/` contains downloaded reference and homepage images.
- `index.html` loads Montserrat, Outfit, Poppins, and Work Sans.

The Invisalign page includes the reference hero, experience statistics, Invisalign Center, price information, six plan cards, consultation form, benefits, disclaimer, clinic locations, and footer.

The Awards & Achievements page includes the award-photo carousel, Lifetime Achievement Award feature, Ministry of Health recognition, 2022–2025 Diamond certificates, annual Invisalign provider history, and clinic recognition section. The Awards & Achievements navigation item routes to `/awards-achievements/`.

Every route uses the same shared header template for clinic phone numbers, the appointment button, both brand images, and navigation. The reference About Us dropdown is consistent across routes: About us links to the reference page, Blogs is a direct item, and Gallery opens a nested menu for Smile Gallery and Video Gallery.

The local `/contact/` page recreates the reference contact experience with the appointment form, four clinic location cards, map, contact details, and footer. All navigation Contact links and appointment calls to action should route to this page.

The Kids Zone page now has the following major sections:

1. Clinic contact strip and navigation.
2. Pediatric hero.
3. Kids Dentistry introduction and children's oral health.
4. Signs a child should see a pediatric dentist.
5. Pediatric treatments.
6. Clinic callout with hospital background.
7. Child-friendly care and advanced dental technology.
8. Habit correction and jaw development.
9. Interactive treatment process.
10. Google Reviews carousel.
11. FAQs.
12. Clinic locations and footer.

## Confirmed Kids Zone desktop reference

Measurements below were gathered from the live reference at approximately 1490 CSS pixels wide. Use them as calibration points, not fixed values for every screen size.

| Section | Reference top | Approx. height | Notes |
|---|---:|---:|---|
| Hero | 189 px | 833 px | Full-width image slider/banner; child image on left, large serif headline and booking link on right. |
| Kids Dentistry and oral health | 1022 px | 1543 px | Pale blue background; two alternating text/image rows. |
| Warning signs | 2606 px | 691 px | Lavender background; portrait on left and text on right. |
| Treatments | 3297 px | 1239 px | Five cards per row on desktop; 10 treatments total. |
| Clinic callout | 4536 px | 521 px | Hospital interior photo; dark translucent centered text panel. Background uses fixed/parallax behavior on desktop. |
| Child-friendly care and technology | 5057 px | 1536 px | Two side-by-side columns. Shared photo/gradient background on the left; solid blue technology panel on the right. |
| Habit correction | 6593 px | 1031 px | Image and long-form text/list in two columns. |
| Treatment process | 7624 px | 774 px | Six selectable steps; vertical list beside a detail panel. |
| Google Reviews | 8398 px | 912 px | Light neutral background and horizontally moving review cards. |
| FAQs | 9309 px | 829 px | Six question-and-answer rows. |
| Locations | 10138 px | 982 px | Heading, location content, and disclaimer before the footer. |

These are page-coordinate readings from one desktop viewport. Differences of a few pixels may come from browser rendering, font loading, sticky header state, or page updates on the reference site.

### Technology section alignment

The current technology section is especially sensitive to its structure:

- The image is a **section-level background**, not a background image limited to the left column.
- The section is centered and uses a desktop content width of about 1142 px at the measured viewport.
- The left image column and right blue column start and end at the same vertical coordinates.
- Reference right-column content begins about 100 px into that column; the text column is comparatively narrow.
- The blue panel has a large smooth lower-right curve. The whole section must clip its shared background at the matching outer curve so the image cannot show through past the blue panel.
- Keep any deliberate gap above the section in the section's outer placement; do not offset the two columns independently.
- On small screens, stack the content, remove the desktop curve if it crowds the layout, and let the section height follow its content.

## Accuracy workflow

For each page or section:

1. **Inspect the exact reference location.** Record the section title, full text, image source, section background, and interaction. Avoid inferring content from a nearby section or an old screenshot.
2. **Compare at the same viewport.** Use the same browser width and scroll position for reference and local pages. Account for the sticky header covering part of the viewport. Always capture screenshots of the full browser viewport; do not crop screenshots to individual elements.
3. **Record measurable bounds.** Compare section top, section height, content width, column widths, image aspect ratio, text width, and major gaps. Do not rely on visual memory alone.
4. **Identify the cause before styling.** Confirm whether an image is an `<img>`, CSS background, fixed background, or a reference slider. Confirm which element owns each background and border radius.
5. **Use the real local asset.** Download the matching reference image where practical. Do not approximate a distinctive image with an unrelated asset if the source is available.
6. **Make one coherent change per visual issue.** Prefer fixing parent layout, content order, or the correct background layer over adding compensating offsets to children.
7. **Recheck both desktop and mobile.** A desktop-only match is not complete if it causes clipping, overflow, tiny text, or broken stacking at mobile widths.
8. **Verify the requested change in-browser.** For visual tasks, inspect the actual rendered page and, where useful, compare element bounds and computed styles. Build and lint only when appropriate or requested.

## Typography, imagery, and style

- Keep font roles consistent with the reference: Montserrat for general Kids Zone content, Georgia/Times-style serif for prominent display headings where observed, and Work Sans for the technology section body copy.
- Avoid global style changes to match one section. Scope typography and color rules under page-specific selectors such as `.kids-page`.
- Preserve original image proportions unless the reference clearly crops the asset. Use `object-fit` and `object-position` deliberately.
- Keep full-width backgrounds independent from constrained content containers when the reference does so.
- Use `background-attachment: fixed` only for the desktop callout where the reference demonstrates parallax/fixed behavior; fall back to scrolling on mobile.
- Match color overlays and opacity on the correct layer. Do not use a dark overlay on the entire content if the reference only overlays a panel.
- For rounded edges, clip the parent shared background and avoid double-applying the same radius to adjacent child panels.

## Behavior and accessibility

- Keep the treatment process tabs functional, keyboard-operable, and synchronized with their detail panel and progress dots.
- Keep the reviews carousel controllable by buttons, pause it on hover/focus, and respect `prefers-reduced-motion`.
- Preserve the Invisalign reference's one-time image entrances: the Center image slides in from the right and the pricing image from the left on first view; honor `prefers-reduced-motion`.
- Make FAQ rows keyboard accessible and ensure the visible indicator reflects their open state.
- Use descriptive image `alt` text for informative imagery; use empty alt text for purely decorative backgrounds.
- Provide visible focus styles and accessible labels for icon-only controls.
- Ensure phone, appointment, map, and email links use appropriate URL schemes and real destinations.
- Keep navigation links valid from both routes; use real routes or homepage anchors rather than anchors that only exist on another page without navigating home.
- Match the shared desktop header dimensions to the reference: a 75 px clinic contact strip followed by a 92 px navy navigation bar. The Services dropdown trigger itself is non-navigating; it exposes Invisalign, Implants, Braces, Root Canal Treatment, Dentures, Crown & bridge, Laser Dentistry, and Tooth Extraction with their page URLs. About Us links to the reference About page and exposes Blogs and Gallery, with Smile Gallery and Video Gallery nested under Gallery.
- Do not invent patient-review quotations, medical claims, pricing, or credentials. Prefer the reference text or verified business content.

## Maintainability improvements to prioritize

1. **Consolidate the Kids Zone stylesheet.** `KidsZone.css` has accumulated layered overrides during iterative matching. Merge duplicate selectors into one authoritative rule per breakpoint while preserving the verified appearance. Remove obsolete rules only after checking their effect.
2. **Extract shared site chrome safely.** Header and footer markup/styles are duplicated between pages. A future refactor can extract shared components, but verify homepage and Kids Zone visuals independently and avoid changing their established navigation behavior.
3. **Separate content from markup.** Keep treatment, process, FAQ, and review data in named arrays with readable records (for example `{ title, description }`) rather than positional arrays as the page evolves.
4. **Review destination links.** Confirm every call-to-action, nav link, phone number, email, map, and review destination works on both routes.
5. **Improve asset traceability.** Use descriptive asset filenames and remove only genuinely unused assets after a reference check.
6. **Improve document metadata.** Set an accurate title and description per route, preferably through a small shared metadata helper if additional pages are added.
7. **Add focused responsive checks.** Compare at representative desktop, tablet, and mobile widths. Pay special attention to the hero, 5-column treatment cards, technology split, sticky header, and carousel.

## Recommended implementation order

1. Finish any known visual differences in the Kids Zone page, especially typography, exact asset choice/crop, review carousel behavior, and location section composition.
2. Audit the homepage and Kids Zone page at matching desktop/mobile breakpoints.
3. Fix route-link behavior and accessibility issues discovered during that audit.
4. Consolidate CSS in small verified batches; avoid a broad redesign while refactoring.
5. Run the existing build/lint checks after implementation work and fix regressions introduced by the changes.

## Definition of done for a section

A section is ready when:

- Its content and order match the reference.
- Its correct image/background and crop are used.
- Its desktop bounds, grid, typography, spacing, colors, and shape are visually close at the same viewport.
- Its interaction works with mouse and keyboard where applicable.
- Its mobile layout remains readable and has no horizontal overflow.
- It does not introduce regressions in the section before or after it.
- The user has had the opportunity to inspect it if they have asked to do their own visual review.
