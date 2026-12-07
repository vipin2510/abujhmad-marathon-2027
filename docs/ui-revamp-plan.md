# UI Revamp — Plan (v2)

Status: **built on branch `ui-revamp`.** Review the live style guide at `/ui-kit` (dev only).

---

## 0. Decisions so far

| #   | Question                       | Decision                                                                                                                                                 |
| --- | ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Signature motif                | **Tribal art** (figures from the logo: dancers, madar drummer, horned headdress). The bib survives only as the registration-ID card on the success page. |
| 2   | Body font                      | **Try Mukta** (Latin + Devanagari). Easy to revert — it's one token.                                                                                     |
| 3   | Background                     | **Pure black `#000`** to match the logo (easy to revert: `--p-black` in tokens.css).                                                                     |
| 4   | Variant helper                 | **`tailwind-variants`**.                                                                                                                                 |
| 5   | Stats strip + runner animation | **Replace with alternatives** (see §2.3).                                                                                                                |
| 6   | Themes                         | **Dark and light**, both from the same tokens. Starts in the device's theme; a toggle cycles device → light → dark.                                      |
| 8   | Tribal figures                 | **Hand-traced into SVG ourselves** (no vector source available) — `src/lib/ui/content/figures.ts`.                                                       |
| 7   | "No direct elements"           | **SwiftUI-style layout tree** — `VStack`, `HStack`, `ZStack`, `Spacer`, `Box`… No raw `<div>`/`<span>`/`<section>` outside `src/lib/ui/`. See §3.        |

## 1. Why the current UI reads as "AI slop"

| Tell                                                                                  | Where                     |
| ------------------------------------------------------------------------------------- | ------------------------- |
| Near-black bg + one acid-mint accent, mint glow shadow on buttons                     | `app.css`, every page     |
| Emoji as icons (🌿 🎟️ 🏆 📅 📍 👨 👩 🏃)                                              | home, register, divider   |
| Identical rounded cards for everything, one radius                                    | `.mad-card` everywhere    |
| Big-number stats strip, gradient radial "grain" washes                                | home, `PageTitle`, footer |
| Tracked-out ALL-CAPS labels, `A · B` meta strings, `Next →` links                     | partners, footer, hero    |
| Centered everything, same section rhythm repeated 7×                                  | home                      |
| Fake stats ("10,000+")                                                                | home                      |
| Hover-lift on every card, decorative looping runner animation                         | partners, `RunnerDivider` |
| Hand-written `<div class="…">` soup, raw `<button>/<input>`, `document.createElement` | every route, `pay.ts`     |

## 2. Design direction

### 2.1 Palette (current theme, semantic tokens, two modes)

Primitive colours (kept from today / from the logo):

| Primitive | Hex       | Source                           |
| --------- | --------- | -------------------------------- |
| `ink`     | `#0B0D0C` | current bg                       |
| `mint`    | `#8EF0B8` | logo wordmark                    |
| `forest`  | `#1F7A3D` | logo hills                       |
| `earth`   | `#7A1414` | logo laterite red                |
| `sand`    | `#E9E2D0` | current text                     |
| `paper`   | `#F6F3EA` | new, light-mode bg (sand lifted) |

Semantic tokens — components only ever use these:

| Token                        | Dark               | Light                                 |
| ---------------------------- | ------------------ | ------------------------------------- |
| `surface`                    | ink                | paper                                 |
| `surface-raised`             | `#151917`          | `#FFFFFF`                             |
| `surface-strong`             | earth              | earth                                 |
| `text`                       | sand               | `#1A1D1B`                             |
| `text-muted`                 | sand 70%           | ink 65%                               |
| `accent` (brand/links/focus) | mint               | forest (mint fails contrast on light) |
| `action` (primary button)    | mint bg / ink text | forest bg / white text                |
| `line`                       | `#2C352F`          | `#DAD4C4`                             |
| `danger` / `success`         | `#E5484D` / mint   | `#B42318` / forest                    |

Theme = `prefers-color-scheme` by default, plus a manual toggle next to the language toggle
(stored per device). No glows, no gradient washes; buttons are flat.

### 2.2 Type

- **Display:** Archivo, condensed width axis, heavy — echoes the logo's "MARATHON".
- **Body:** Mukta (one family for Latin + Devanagari); Hindi gets +0.1 line-height via a
  `:lang(hi)` token.
- Sentence case, no all-caps eyebrows. Scale defined once in tokens
  (`display / title / heading / body / callout / caption`).

### 2.3 Tribal art as the signature

- Trace 5–6 SVG figures from the logo's own artwork: two dancers, madar drummer, horned headdress,
  tree, birds. One stroke style, single colour (`currentColor`) so they theme automatically.
- **Hero:** real photo, left-aligned headline + register button; a **frieze of dancing figures**
  along the bottom edge of the hero, with one orchestrated entrance (figures step in once on load,
  then still). Reduced-motion: static.
- **Replaces the stats strip → "Race facts" row**: four plain, _true_ facts with icons — `21 km`,
  `21 Feb 2027`, `₹15 lakh prizes`, `Free for Narayanpur runners`. No invented numbers.
- **Replaces the runner animation → `TribalFrieze` divider**: a static repeating band of figures
  (like a painted wall border) between major sections, used at most twice per page.
- Empty / success / error states each get one figure (drummer = success, etc.).
- Success page: registration ID shown as a **race bib card** (screenshot-friendly).

### 2.4 Layout

Left-aligned, asymmetric two-column on desktop, single column on mobile, ≥48px tap targets,
sticky bottom "Register" bar on mobile.

Home (trimmed): Hero + frieze → Race facts → About (photo + text) → Video → Gallery strip →
Partners → Register band.

```
Desktop hero                                   Mobile hero
┌────────────────────────────────────────┐     ┌────────────────┐
│[logo]  nav…        [हिंदी][◐][Register] │     │[logo] [हिं][◐][≡]│
│                                        │     │     photo      │
│ Run through the heart of Abujhmad      │     │ Run through…   │
│ 21 Feb 2027 · Narayanpur               │     │ [ Register ]   │
│ [ Register — 2 min ]                   │     │ ⟡ﾐ⟡ﾐ⟡ﾐ frieze   │
│         (photo, darkened left→right)   │     ├────────────────┤
│ ⟡ﾐ⟡ﾐ⟡ﾐ⟡ﾐ⟡ﾐ  tribal frieze  ⟡ﾐ⟡ﾐ⟡ﾐ⟡ﾐ  │     │ [ Register ]   │◀ sticky
└────────────────────────────────────────┘     └────────────────┘
```

## 3. UI architecture — a SwiftUI-style view tree

**Principle:** pages and patterns are written as a tree of layout + content views. Spacing,
alignment, placement, colour and type live _inside_ those core views. Change `VStack`'s spacing
scale once → every vertical rhythm on the site changes.

### 3.1 Core layout views (`src/lib/ui/layout/`)

| View         | SwiftUI analogue          | Key props                                                                                                                                 |
| ------------ | ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `VStack`     | `VStack`                  | `spacing`, `align` (leading·center·trailing·stretch), `justify`, `as`                                                                     |
| `HStack`     | `HStack`                  | `spacing`, `align` (top·center·bottom·baseline), `justify`, `wrap`, `as`                                                                  |
| `ZStack`     | `ZStack`                  | `align` (9-point) — layers children (hero photo + scrim + content)                                                                        |
| `Stack`      | `ViewThatFits`/adaptive   | `axis={{ base: 'v', md: 'h' }}` — vertical on mobile, horizontal on desktop                                                               |
| `Spacer`     | `Spacer`                  | `min` — pushes siblings apart                                                                                                             |
| `Grid`       | `LazyVGrid`               | `columns={{ base: 1, sm: 2, lg: 4 }}`, `spacing`                                                                                          |
| `Box`        | a `View` + modifiers      | `padding`, `paddingX/Y`, `background` (token), `radius`, `border`, `frame` (maxWidth/minHeight), `as` (section·article·header·nav·ul·li…) |
| `Container`  | readable-width frame      | `width`: prose · content · wide                                                                                                           |
| `Section`    | `Section`                 | `tone` (surface·raised·strong), page-level vertical rhythm                                                                                |
| `ScrollView` | `ScrollView(.horizontal)` | `axis`, snap — gallery strip                                                                                                              |
| `Divider`    | `Divider`                 | `orientation`                                                                                                                             |

All spacing values come from one scale: `none · 3xs · 2xs · xs · sm · md · lg · xl · 2xl · 3xl`.
Every prop accepts a responsive object (`{ base: 'md', lg: 'xl' }`). `as` keeps HTML semantic
without anyone writing the tag directly.

### 3.2 Content & control views (`src/lib/ui/`)

- **content/** `Text` (variant + tone + `as`), `Heading`, `Icon`, `Image` (ratio, alt required),
  `Video`, `Illustration` (tribal figures), `Badge`, `Link`
- **controls/** `Button` (primary·secondary·ghost·danger; sm·md·lg; `href` → link; loading),
  `Toggle`, `SegmentedControl` (language, theme)
- **form/** `Form`, `Field` (label/hint/error/aria wiring), `TextField`, `Picker` (select),
  `Checkbox`, `ChoiceGroup` (big tappable options), `StepProgress`, `FormActions`
- **feedback/** `Alert`, `Spinner`, `EmptyState`
- **presentation/** `Disclosure` (FAQ, native `<details>`), `Sheet` (mobile menu)
- **system/** `PaymentRedirect` (declarative gateway form, replaces `createElement` in `pay.ts`),
  `ThemeProvider`, `Head` (title/meta)

Variants for all of these are defined with **`tailwind-variants`** in a `*.variants.ts` beside each
component, so the look of a view is in one file and the markup stays clean.

### 3.3 Layers

```
src/lib/ui/          tokens + core views above (the ONLY place raw HTML/Tailwind lives)
src/lib/patterns/    event-specific composites built only from ui/:
                     SiteHeader, SiteFooter, MobileRegisterBar, Hero, RaceFacts, TribalFrieze,
                     AboutSplit, VideoFeature, GalleryStrip, PartnerStrip, PrizeTable,
                     ScheduleTimeline, FaqList, RegisterBand, RegistrationShell, FeeSummary, BibCard
src/lib/content/     data: nav.ts, home.ts (section order), partners.ts, gallery.ts
src/routes/          compose patterns + layout views; no styling
```

### 3.4 What a page looks like

```svelte
<!-- src/routes/prizes/+page.svelte -->
<Head title={$t('prizes.title')} />
<PageHeader title={$t('nav.prizes')} lead={$t('prizes.lead')} />
<Section>
	<Container width="wide">
		<Grid columns={{ base: 1, lg: 3 }} spacing="lg">
			{#each PRIZE_CATEGORIES as cat (cat.category)}
				<PrizeTable {cat} />
			{/each}
		</Grid>
	</Container>
</Section>
```

```svelte
<!-- inside patterns/Hero.svelte -->
<ZStack align="bottomLeading" as="header">
	<Image src={hero.src} alt={$t('home.hero_alt')} fill />
	<Box background="scrim" frame={{ fill: true }} />
	<Container width="wide">
		<VStack spacing="lg" align="leading" padding={{ base: 'lg', md: '3xl' }}>
			<Text variant="display" as="h1">{$t('home.tagline')}</Text>
			<Text tone="muted">{EVENT.dateLabel}, {EVENT.venue}</Text>
			<HStack spacing="sm" wrap>
				<Button href="/register" size="lg">{$t('home.cta')}</Button>
				<Button href="/about" variant="ghost" size="lg">{$t('nav.about')}</Button>
			</HStack>
		</VStack>
	</Container>
	<TribalFrieze />
</ZStack>
```

Zero `class=` attributes, zero raw tags.

### 3.5 Rules (enforced by `npm run lint:ui`, run inside `npm run check`)

In `src/routes/**` and `src/lib/patterns/**`:

1. No raw HTML elements (`div`, `span`, `section`, `p`, `h1–6`, `a`, `button`, `input`, `select`,
   `img`, `video`, `ul/li`…). Use views; pick the semantic tag with `as`.
2. No `class=` / `style=` attributes.
3. No `document.*`, `querySelector`, `createElement`. Inside `ui/`, only `bind:this` when there's
   no declarative way (video playback, focus).
4. No hex colours or raw palette utilities — semantic tokens only, and only in `ui/`.
5. All copy via `$t()`; icons via `<Icon>`; no emoji.

Escape hatch: a `// ui-lint-ignore: <reason>` comment on the line, so exceptions are visible in
review.

## 4. Rollout (each phase a reviewable commit)

1. **Foundation** — tokens (dark + light), fonts, `tailwind-variants`, layout views, content/control
   views, icon set, `lint:ui`, and a hidden **`/_ui` page** listing every view and variant in both
   themes (our style guide — you review this before any page changes).
2. **Shell** — SiteHeader (language + theme toggles), SiteFooter, MobileRegisterBar,
   RegistrationShell.
3. **Registration flow** — form views, individual + team flows, `PaymentRedirect`, success
   page with BibCard.
4. **Tribal art + Home** — trace figures, Hero, RaceFacts, TribalFrieze, trimmed home.
5. **Content pages** — about, prizes, schedule, route, gallery, FAQ, contact.
6. **Polish** — apple-design review (accessibility, contrast in both themes, type sizes, Hindi
   line-height), reduced motion, 360px device check.

No backend/API changes in this revamp; security fixes stay a separate track.

## 5. Where things live

| Change…                                     | Edit                                                                                                           |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| A colour, radius, font size                 | `src/lib/ui/tokens/tokens.css` (primary red = `--action`, secondary green = `--accent`)                        |
| Scroll reveal / parallax timing             | `src/lib/ui/tokens/motion.css`; opt a view in with `reveal` or `reveal="stagger"` (Sections reveal by default) |
| The spacing scale (all gaps/paddings)       | `src/lib/ui/tokens/scale.ts`                                                                                   |
| How every button / field / text style looks | the component in `src/lib/ui/`                                                                                 |
| Home section order                          | `src/lib/content/home.ts`                                                                                      |
| Nav links, partners, photos                 | `src/lib/content/*.ts`                                                                                         |
| Any copy (Hindi + English)                  | `src/lib/i18n/dict.ts`                                                                                         |
| Dates, fees, prizes, schedule order         | `src/lib/config/event.ts`                                                                                      |
| A tribal figure                             | `src/lib/ui/content/figures.ts`                                                                                |

`npm run check` = type check + `lint:ui` (fails on raw HTML, `class=`, hex colours, emoji or DOM access in routes/patterns).
