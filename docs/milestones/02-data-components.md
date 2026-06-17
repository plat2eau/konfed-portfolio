# Milestone 2 - Static Data and Reusable Components

## Purpose

Create reusable static data and components so pages can be assembled cleanly.

## Required Context

Use static data files for the first version. Do not invent real clients, logos, testimonials, performance numbers, years of experience, or project counts.

Reusable data to create:

- `services`
- `projects`
- `audiences`
- `processSteps`
- `proofItems`
- `navLinks`, if useful

Services data:

```ts
[
  { title: "Video Production", group: "Production", description: "Concept, filming, production, and delivery for brands, artists, events, products, and campaigns." },
  { title: "Video Post Production", group: "Post-Production", description: "Editing, color, subtitles, motion, VFX, and finishing for raw footage." },
  { title: "Audio Production", group: "Production", description: "Clean sound, voice enhancement, sound design, podcast editing, music integration, and mastering." },
  { title: "Photo Editing", group: "Post-Production", description: "Retouching, cleanup, color correction, background cleanup, and image enhancement." },
  { title: "Reels & Shorts Editing", group: "Social Content", description: "Short-form edits built for hooks, pace, retention, and platform fit." },
  { title: "Social Media Content Creation", group: "Social Content", description: "Platform-ready posts, reels, stories, ad creatives, campaign creatives, and content packages." },
  { title: "Motion Graphics", group: "Post-Production", description: "Logo animations, animated typography, lower thirds, transitions, explainer graphics, and social animations." },
  { title: "Thumbnail & Creative Design", group: "Social Content", description: "YouTube thumbnails, reel covers, campaign thumbnails, podcast covers, and promotional graphics." },
  { title: "Brand Content Production", group: "Social Content", description: "Monthly content packs, campaign assets, product visuals, promotional videos, brand reels, and multi-platform delivery." }
]
```

Placeholder project data:

```ts
[
  { title: "Brand Campaign Edit", category: "Video Post Production", industry: "Brand Content", description: "A polished campaign edit prepared for social, ads, and web delivery." },
  { title: "Restaurant Reel Series", category: "Reels & Shorts Editing", industry: "Restaurant Content", description: "Short-form food edits with fast pacing, captions, music sync, and platform-ready formatting." },
  { title: "Creator Content Pack", category: "Social Media Content Creation", industry: "Creator Content", description: "A set of platform-ready edits and visuals for consistent creator publishing." },
  { title: "Product Photo Cleanup", category: "Photo Editing", industry: "Product Content", description: "Retouching, cleanup, and color refinement for a sharper product presentation." },
  { title: "Motion Identity Elements", category: "Motion Graphics", industry: "Brand Content", description: "Animated titles, transitions, and lower thirds for a more professional content system." },
  { title: "Thumbnail Design Set", category: "Thumbnail & Creative Design", industry: "YouTube / Campaign Creative", description: "High-contrast thumbnail concepts built for clarity, hierarchy, and discovery." }
]
```

Audience items:

- Businesses
- Creators & Influencers
- Restaurants & Cafes
- Real Estate Agencies
- Local Brands
- Marketing Agencies

Process steps:

1. Brief
2. Direction
3. Create / Edit
4. Review
5. Deliver

## Scope For This Chat

Build data and reusable components only. Do not assemble full pages unless needed for preview.

## Tasks

- [x] Create service data.
- [x] Create placeholder project data.
- [x] Create audience data.
- [x] Create process step data.
- [x] Create proof/credibility placeholder data.
- [x] Create nav link data if useful.
- [x] Build button/link component if useful.
- [x] Build section header component if useful.
- [x] Build service card.
- [x] Build project card.
- [x] Build process step.
- [x] Build contact CTA.
- [x] Build form field components if useful.

## Deliverables

- Static data files.
- Reusable components needed by the pages.

## Verification

- [x] Components can render from static data.
- [x] No fake clients, testimonials, logos, or metrics are added.
- [x] Components are responsive enough for later page use.

## Progress

- [ ] Not started
- [ ] In progress
- [x] Complete

## Completion Notes

Add notes here when done:

- Added typed static data in `src/data/site.ts`.
- Added reusable link button, section header, service card, project card, process step, contact CTA, and form field components.
- Reused `navLinks`, `services`, and `proofItems` in existing header/footer/home sections for static data render coverage.
- Verified with `npm run lint` and `npm run typecheck`.
- Playwright visual tests were not run because this milestone did not assemble new pages and the referenced `docs/REFERENCE_SCREENSHOTS/homepage-reference.png` file is not present.
