# Blog Table of Contents — Feature Documentation & Porting Guide

A reusable, dependency-light "On this page" navigation for long-form articles. It lists every
heading, highlights the section you are reading, shows reading progress, and gives mobile readers a
sticky pill that opens the same list in a bottom sheet.

This document covers the full feature, every sub-feature, the contracts between files, the edge
cases that were found the hard way, and a step-by-step guide for re-implementing it in another
project.

> Reference implementation in this repo:
>
> - `next-app/lib/blog/toc.ts` — heading text, slugs and TOC building (framework-free)
> - `next-app/components/blog/TableOfContents.tsx` — UI, scrollspy, progress, mobile sheet
> - `next-app/components/blog/PortableTextRenderer.tsx` — renders headings with the same ids
> - `next-app/app/blog/[slug]/page.tsx` — layout and wiring

---

## 1. Goals

| Goal | Result |
| --- | --- |
| No click needed on desktop | The rail is always open at `lg` and up |
| The highlight follows reading | Scroll-based scrollspy, verified at top / middle / bottom |
| Links always resolve | One shared id function for TOC and rendered headings |
| Works on long articles | Internal scroll, active item auto-scrolled into view |
| Good mobile UX | Sticky pill with the current section + bottom sheet |
| A11y | `nav` landmark, `aria-current`, `aria-expanded`/`aria-controls`, `role="dialog"`, Escape, focus rings |
| Reduced motion respected | `useReducedMotion()` gates every animation |

---

## 2. Sub-features (mini-feature map)

Each sub-feature is independently portable; you can ship 1–4 for a minimal version.

| ID | Sub-feature | Where |
| --- | --- | --- |
| **F1** | Shared heading model — full text extraction, canonical slug, duplicate suffixes, empty-heading filter | `lib/blog/toc.ts` |
| **F2** | Always-open desktop rail (no toggle) | `TableOfContents` desktop variant |
| **F3** | Scrollspy — active section derived from scroll position, bottom-of-page fallback | `useReadingState` |
| **F4** | Reading progress — rail fill % (desktop) and top strip (mobile) | `useReadingState` + `TocList` |
| **F5** | Rail visuals — 2 px track, 2 px brand progress fill, active dot on the rail | `TocList` |
| **F6** | Level indentation (h3 nested under h2) + two-line truncation with tooltip | `TocList` |
| **F7** | Auto-scroll of the active item inside the TOC's own scroll container | `TocList` effect |
| **F8** | Mobile sticky pill + bottom sheet, closes on Escape / backdrop / selection | `TableOfContents` mobile variant |
| **F9** | Accessibility semantics and focus management | both variants |
| **F10** | Heading rendering with identical ids, inline marks preserved, hidden `#` anchor | `PortableTextRenderer` |
| **F11** | Page layout — 3/6/3 grid, a single sticky wrapper, mobile bottom padding | `app/blog/[slug]/page.tsx` |

---

## 3. Architecture and data flow

```
Sanity Portable Text (post.body)
        │
        ├── buildToc(blocks) ──► { toc: TocItem[], idByKey: Record<_key, id> }
        │                                   │
        │                                   ├──► <TableOfContents toc={toc} />            (desktop rail)
        │                                   ├──► <TableOfContents toc={toc} variant="mobile" />
        │                                   └──► headingIds={idByKey} ──► <PortableTextRenderer />
        │                                                                  └── <hN id={idByKey[_key] ?? slugify(text)}>
        │
        └── heading text / slug shared by BOTH sides → TOC href === rendered id
```

Rules that keep it correct:

1. **One slug function.** `slugify()` is used by the TOC builder and as the renderer fallback.
2. **Prefer the key map.** The page passes `idByKey` so the renderer does not have to re-derive
   duplicates (e.g. `slug`, `slug-2`).
3. **Headings are the anchors.** The TOC never generates ids of its own.
4. **State lives in the component.** `activeId` and `progress` are derived from scroll position only —
   no per-link observers, no `IntersectionObserver`.

---

## 4. Contracts / API

### 4.1 `lib/blog/toc.ts`

```ts
export interface TocItem {
  id: string;      // final, de-duplicated anchor id
  title: string;   // full heading text (marks flattened)
  level: 1 | 2 | 3;
}

export const TOC_HEADING_STYLES = ['h1', 'h2', 'h3'] as const;

/** Recursively flatten Portable Text children (spans, bold, links, arrays). */
export const extractBlockText: (node: unknown) => string;

/** Canonical slug: accents stripped, lowercased, non-alphanumerics → '-'. */
export const slugify: (text: string) => string;

export interface BuiltToc {
  toc: TocItem[];
  idByKey: Record<string, string>; // block._key → final id
}

export const buildToc: (blocks: unknown, styles?: readonly string[]) => BuiltToc;
```

Guarantees:

- Headings with no text are skipped (no orphan links).
- Repeated titles become `slug`, `slug-2`, `slug-3`…
- A slug can never be empty (`section` fallback).
- `idByKey` contains exactly the keys that appear in `toc`.

### 4.2 `components/blog/TableOfContents.tsx`

```ts
interface TableOfContentsProps {
  toc: TocItem[];
  /** 'desktop' = always-open rail (default); 'mobile' = sticky pill + sheet. */
  variant?: 'desktop' | 'mobile';
}
```

- Renders `null` when `toc` is empty.
- Renders no heading text, no article markup — links and chrome only.
- Self-contained state; the parent only supplies `toc` and places it in the layout.

### 4.3 `components/blog/PortableTextRenderer.tsx`

```ts
interface PortableTextRendererProps {
  content: any;
  headingIds?: Record<string, string>; // _key → id, from buildToc
}
```

The renderer is the *other half* of the contract: it must render headings with the same ids and
the same `scroll-mt`, or every TOC link becomes a dead anchor.

---

## 5. Behaviour specification

### 5.1 Heading ids (F1, F10)

- Text is flattened from all spans, then whitespace-collapsed and trimmed.
- `slugify`: `NFKD` → strip diacritics → lowercase → `[^a-z0-9]+` → `-` → trim dashes.
  So `"What's New?"` → `what-s-new`.
- Ids are `idByKey[block._key]` when provided, otherwise `slugify(text)`, otherwise `section`.
- Headings get `scroll-mt-28` (112 px): clears a 64 px sticky navbar plus breathing room.
- The hover `#` anchor is decorative: `aria-hidden="true"` and `tabIndex={-1}` so it is not a tab
  stop and not announced. The visible heading text keeps inline marks (`children`, not a flattened
  string).

### 5.2 Desktop rail (F2)

- Always visible from `lg` up. **No toggle, no chevron, no `isExpanded` state.**
- Eyebrow label "On this page" (`text-xs uppercase tracking-[0.14em]`).
- Placed inside `<div className="sticky top-24">` in a `lg:col-span-3` column.
- Entrance animation only (`opacity`/`y`), disabled under reduced motion.

### 5.3 Scrollspy (F3)

At every measurement:

1. Resolve each `TocItem.id` to `document.getElementById(id)`; if none exist, bail.
2. If `innerHeight + scrollY >= scrollHeight - 8` → activate the **last** heading.
3. Otherwise activate the **last** heading whose `getBoundingClientRect().top <= 96`.
4. Default to the **first** heading when nothing has crossed the offset yet (page top).

Why this instead of `IntersectionObserver`: an observer fires only on intersections, so between
sections — and during fast scrolling — nothing is intersecting and the highlight clears. A
position-based rule always has an answer.

### 5.4 Progress (F4)

`progress = clamp(scrollY / (scrollHeight - innerHeight)) * 100`, clamped to 0–100 and 0 when the
page does not scroll. Measured in the *same* handler so highlight and progress never disagree.

- Desktop: fills the rail from the top (`height: ${progress}%`).
- Mobile: 2 px strip at `top-16`, `width: ${progress}%`.

### 5.5 Rail visuals and list items (F5, F6, F7)

- Track: `absolute inset-y-0 left-0 w-[2px] bg-gray-200 dark:bg-white/10`.
- Progress fill: same geometry, `bg-brand-500`, `transition-[height]`.
- Active item: brand text, `bg-brand-50` (dark: `bg-brand-900/20`), `font-semibold`,
  plus a 6 px dot centred on the rail (`ring-2 ring-white dark:ring-gray-900`).
- Indentation: `paddingLeft: 16 + (level - 1) * 12` — h3 sits under h2.
- Long titles: `line-clamp-2` plus `title={item.title}` for the tooltip.
- The list scrolls itself (`max-h-[70vh] overflow-y-auto scrollbar-hide`) and keeps the active item
  visible by adjusting `scrollTop` by the item's centre offset (never `scrollIntoView`, which can
  scroll the page).

### 5.6 Mobile pill and sheet (F8)

- Fixed pill along the bottom (`max-w-md`, rounded-full, backdrop blur) showing the **current**
  section title, `aria-expanded`, `aria-controls="mobile-toc-panel"`.
- Sheet: full-screen fixed wrapper with a backdrop `<button aria-label="Close table of contents">`,
  and a bottom panel `role="dialog" aria-modal="true" aria-label="Table of contents"` with a close
  button and the same `TocList` (`max-h-[50vh]`).
- Closes on: backdrop click, close button, **Escape** (window `keydown` while open), and link
  selection (`onSelect`).
- **Closes instantly** (the sheet is conditionally rendered). Only the *opening* animation uses
  Framer Motion, so dismissal never waits on animation frames.
- Mobile progress strip persists independently of the sheet.

### 5.7 Layout (F11)

```
grid grid-cols-12 gap-8
  aside  hidden lg:block lg:col-span-3   → sticky top-24 → <TableOfContents />
  article          col-span-12 lg:col-span-6
  aside  hidden lg:block lg:col-span-3   → related posts + author bio
container px-6 py-10 pb-28 lg:pb-10      → pb-28 keeps the fixed pill off the last line
<TableOfContents toc={toc} variant="mobile" />
```

Measured here: TOC ≈ 23 % and article ≈ 49 % of grid width at 1280 px. Use **exactly one**
sticky wrapper per column — nesting `sticky` inside `sticky` produces unreliable offsets.

---

## 6. Scroll scheduling (the part that is easy to get wrong)

`useReadingState` listens to `scroll` (passive), `resize` and `visibilitychange`, and measures with a
**leading-edge time throttle**:

```ts
const SCROLL_OFFSET = 96;
const THROTTLE_MS = 80;

let lastRun = 0;
let timeout = 0;

const schedule = () => {
  const now = performance.now();
  if (now - lastRun >= THROTTLE_MS) {   // leading edge: measure immediately
    lastRun = now;
    measure();
    return;
  }
  if (timeout) return;                  // one trailing timer, never reset
  timeout = window.setTimeout(() => {
    timeout = 0;
    lastRun = performance.now();
    measure();
  }, THROTTLE_MS);
};
```

Hard-won lessons (each of these was an actual bug during development):

1. **Do not throttle with `requestAnimationFrame` alone.** Background tabs suspend rAF entirely, so
   the highlight and progress freeze until the reader switches back.
2. **Do not reset a pending trailing timer on every event.** Under tab timer throttling the timer
   keeps being pushed back and never fires — the highlight stops updating while scrolling.
3. **Do not ignore events while a timer is pending.** The leading edge must still measure, so at least
   one update always lands.
4. **Do not depend on an exit animation to unmount a modal.** If animation frames are frozen the
   backdrop lingers and can block the page; conditional rendering is deterministic.
5. **Do not measure with `offsetTop` across containers.** Use `getBoundingClientRect()` (viewport
   relative) and compare with the sticky offset; it works regardless of positioned ancestors.

---

## 7. Dependencies and prerequisites

| Dependency | Used for | Required? |
| --- | --- | --- |
| Tailwind CSS (v4 here) | All styling | Yes |
| `@heroicons/react` (`ListBulletIcon`, `ChevronDownIcon`, `XMarkIcon`) | Pill / sheet icons | Yes (any icon set works) |
| `clsx` | Conditional classes | Yes (or `clsx`/`tailwind-merge`/template strings) |
| `framer-motion` | Desktop fade-in, sheet slide | Optional — replace with CSS transitions |
| `@portabletext/react` | Rendering article body | Only if the CMS is Portable Text |

CSS prerequisites to port with the component:

- `scrollbar-hide` utility (this repo has it in `styles/globals.css`).
- Brand palette: `brand-50 … brand-900`, plus your text tokens (`text-text-light`, `text-text-dark`)
  — remap them to your theme in one place.
- `line-clamp-2` (core in Tailwind v4; plugin in v3).

---

## 8. Porting guide (another Next.js / React project)

### Step 1 — copy the pure module

Copy `lib/blog/toc.ts` unchanged. It has no imports and no DOM access, so it also works in a
server component, a route handler or a test.

```ts
export const slugify = (text: string) =>
  text
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
```

### Step 2 — build the TOC on the server

```ts
const { toc, idByKey } = buildToc(post.body);
// toc:      [{ id: 'what-s-new', title: "What's New?", level: 2 }, ...]
// idByKey:  { 'blk123': 'what-s-new', ... }
```

### Step 3 — pass the key map into the renderer

```tsx
<PortableTextRenderer content={post.body} headingIds={idByKey} />
```

Every heading must render `id={headingIds[value._key] ?? slugify(text)}` and `scroll-mt-28`.
If your content is Markdown, add ids with a rehype/remark slug plugin and feed the *same* slug
function into `idByKey` — do not slugify twice with two libraries.

### Step 4 — place both TOC variants

```tsx
<div className="grid grid-cols-12 gap-8">
  <aside className="hidden lg:block lg:col-span-3">
    <div className="sticky top-24"><TableOfContents toc={toc} /></div>
  </aside>

  <article className="col-span-12 lg:col-span-6">{/* article */}</article>

  <aside className="hidden lg:block lg:col-span-3">{/* related / author */}</aside>
</div>

<TableOfContents toc={toc} variant="mobile" />
```

### Step 5 — align the constants

| Constant | Value here | Set it to |
| --- | --- | --- |
| `SCROLL_OFFSET` | `96` | sticky navbar height + ~32 px |
| heading `scroll-mt-28` | `112px` | same as `SCROLL_OFFSET` + 16 px |
| `sticky top-24` | `96px` | below your sticky navbar |
| mobile strip `top-16` | `64px` | your navbar height |
| grid | 3 / 6 / 3 | ≥ 3 for TOC, ≥ 6 for the article |

### Step 6 — acceptance checklist

- [ ] At ≥ `lg`, the list is visible with **no click**, and has no toggle chevron.
- [ ] Clicking each link scrolls so the heading's top is ≈ 112 px from the viewport top.
- [ ] Scrolling to the top highlights the first heading.
- [ ] Scrolling to the middle highlights the section you are in.
- [ ] At the document bottom, the **last** heading is highlighted and progress reads 100 %.
- [ ] At < `lg`, the desktop rail is hidden and the pill appears with the current section.
- [ ] Pill opens the sheet; Escape, backdrop, close button and selecting a link all close it.
- [ ] `Tab` reaches every link and shows a visible focus ring.
- [ ] With `prefers-reduced-motion: reduce`, no slide/fade plays and nothing is stuck open.
- [ ] Two headings with the same title produce two working, distinct anchors.
- [ ] Headings containing `?`, `'`, `:` or split by bold/links still link correctly.

---

## 9. Accessibility checklist

- `<nav aria-label="Table of contents">` for the desktop rail.
- `aria-current="true"` on exactly one link (the active one).
- Pill: `aria-expanded` (true/false) and `aria-controls="mobile-toc-panel"`.
- Sheet: `role="dialog"`, `aria-modal="true"`, an accessible label, and labelled close controls.
- Escape closes the sheet; clicking a link closes it as part of navigation.
- `focus-visible:ring-2 ring-brand-500` on every interactive element.
- Decorative elements (`#` anchor, rail track/fill, active dot) are `aria-hidden="true"`; the `#`
  anchor is also removed from the tab order.
- The sheet is only rendered on small screens (`lg:hidden`), so no hidden duplicate landmark.

---

## 10. Verification performed in this project

| Check | Method | Result |
| --- | --- | --- |
| Types | `npx tsc --noEmit` | exit 0 |
| Dev server | `GET /blog`, `/blog/sample`, `/blog/sample-2`, `/blog/sample-3` | 200; unknown slug 404 |
| Anchor parity | compared TOC `href`s with rendered `<hN id>` per post | identical |
| No-click rail | SSR HTML contains 3 links; visible at 1280, hidden at 390 | pass |
| Scrollspy | page top → first/0 %; mid → third/45.43 %; bottom → last/100 % | pass |
| Mobile | pill shows current section; sheet opens with active marked; Escape and link select close it | pass |
| Anchor landing | heading top = 112 px after selecting a link | pass |
| Console | no TOC errors (only pre-existing image/`metadataBase` warnings) | pass |

Not verified (be explicit when you port it too): no real content had an h3 or a punctuated heading,
so those paths were validated by unit checks on `buildToc`/`slugify` only; live trackpad scrolling
was not observed inside a visible browser tab; the sheet was not scroll-tested; dark mode was not
inspected; the auto-scroll behaviour with a very long heading list was not exercised.

---

## 11. Known limitations

- Progress is **whole-page**, not article-only: a tall hero delays the first percent and a long footer
  drives it to 100 % before the article ends. For article-only progress, denominator
  `article.scrollHeight` instead of `document.documentElement.scrollHeight`.
- The scrollspy assumes headings are in document order (`buildToc` preserves block order); headings
  rendered inside floating/aside elements would break the monotonic top checks.
- A heading at the very end of the article may never cross the 96 px offset; the bottom fallback
  handles it, which is why the last section only highlights near the page end.
- The list is capped at `70vh` (desktop) / `50vh` (mobile sheet); extremely long TOCs need that
  internal scroll (auto-scrolled by F7).
- `prose` classes are inert unless the Tailwind typography plugin is installed; typography here comes
  from the renderer's own heading/paragraph classes.

---

## 12. Changelog of this feature

| Change | Notes |
| --- | --- |
| Shared `buildToc` + `slugify` | Fixed TOC/heading slug mismatch (`whats-new` vs `what-s-new`) |
| Full heading text | Fixed headings split across marks using only the first span |
| `h3` renderer | Fixed TOC entries with no rendered heading |
| Always-open rail | Removed the click-to-expand gate |
| Scroll-position scrollspy | Replaced `IntersectionObserver` that cleared between sections |
| Reading progress | Rail fill + mobile strip |
| Mobile pill + sheet | Replaced the `<details>` disclosure |
| 3/6/3 grid + single sticky | Wider TOC, no nested `sticky` |
| Leading-edge throttle | Fixed frozen highlight in background tabs (rAF) and timer starvation |
| Instant sheet close | Removed dependence on exit animation |
