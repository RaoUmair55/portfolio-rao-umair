---
name: Rao Umair Ahmed Portfolio
description: A Fluent-inspired portfolio that makes real engineering work clear and approachable.
colors:
  signal-blue: "#1769ff"
  frost-page: "#f4f7fc"
  cloud-surface: "#ffffff"
  mist-surface: "#eaf1fb"
  midnight-ink: "#171d32"
  soft-ink: "#39445b"
  muted-ink: "#56647c"
  quiet-rule: "#d7dfec"
  strong-rule: "#bac8db"
  signal-cyan: "#007cae"
  signal-green: "#087c50"
  signal-ochre: "#805c00"
  signal-coral: "#c33f18"
  signal-violet: "#6848c5"
typography:
  display:
    fontFamily: "Segoe UI Variable, Segoe UI, sans-serif"
    fontSize: "clamp(50px, 5.3vw, 75px)"
    fontWeight: 720
    lineHeight: 1.02
    letterSpacing: "-0.058em"
  headline:
    fontFamily: "Segoe UI Variable, Segoe UI, sans-serif"
    fontSize: "clamp(34px, 4.4vw, 60px)"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.052em"
  title:
    fontFamily: "Segoe UI Variable, Segoe UI, sans-serif"
    fontSize: "clamp(20px, 2vw, 28px)"
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "-0.035em"
  body:
    fontFamily: "Inter, Segoe UI, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "JetBrains Mono, Consolas, monospace"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: 1.4
rounded:
  control: "12px"
  card: "16px"
  pill: "999px"
spacing:
  page-gutter: "clamp(20px, 5vw, 68px)"
  section-block: "clamp(76px, 9vw, 124px)"
  content-width: "1240px"
components:
  button-primary:
    backgroundColor: "{colors.signal-blue}"
    textColor: "#ffffff"
    rounded: "{rounded.control}"
    padding: "12px 19px"
    height: "49px"
  button-secondary:
    backgroundColor: "{colors.cloud-surface}"
    textColor: "{colors.midnight-ink}"
    rounded: "{rounded.control}"
    padding: "12px 19px"
    height: "49px"
  filter-chip:
    backgroundColor: "{colors.cloud-surface}"
    textColor: "{colors.soft-ink}"
    rounded: "{rounded.pill}"
    padding: "8px 14px"
  contact-field:
    backgroundColor: "{colors.cloud-surface}"
    textColor: "{colors.midnight-ink}"
    rounded: "10px"
    padding: "10px 12px"
    height: "46px"
---

# Design System: Rao Umair Ahmed Portfolio

## Overview

**Creative North Star: "The Clear Signal"**

The portfolio uses a light Fluent / Apple-inspired visual language to make Rao's profile, project work, and next steps easy to scan. A cool, near-white canvas and dark navy typography establish a calm reading surface; crisp blue actions and restrained category colors give the content structure without turning the interface into decoration.

The page opens with an editorial two-column introduction and an original developer illustration, then moves through skills, real projects, planned directions, education, research interests, credentials, and contact. Project art is explicitly identified as illustrative, and project copy stays grounded in the editable portfolio data. A persistent dark theme preserves the same hierarchy for lower-light viewing.

**Key Characteristics:**
- Spacious, responsive composition with a clear recruiter-oriented reading path.
- Blue as the primary action and navigation signal; category colors stay role-based.
- Self-hosted Inter and JetBrains Mono paired with the Fluent system heading stack.
- Rounded controls, precise borders, and soft offset shadows for restrained depth.
- Original vector artwork is labeled as illustration rather than project evidence.

## Colors

The light palette pairs cool blue-white surfaces and navy text with a vivid blue action color; cyan, green, ochre, coral, and violet distinguish supporting disciplines.

### Primary
- **Clear Signal Blue** (#1769ff): Primary actions, links, selected filters, and focused controls.

### Secondary
- **Research Cyan** (#007cae): Supporting research and technical accents.
- **Learning Green** (#087c50): Web-development and positive category accents.

### Tertiary
- **Quiet Ochre** (#805c00): Warm, restrained category signal.
- **Soft Coral** (#c33f18): Cybersecurity category accent.
- **Study Violet** (#6848c5): Programming and computer-vision accents.

### Neutral
- **Frost Page** (#f4f7fc): Main light-theme canvas.
- **Cloud Surface** (#ffffff) and **Mist Surface** (#eaf1fb): Cards and section contrast.
- **Midnight Ink** (#171d32), **Soft Ink** (#39445b), and **Muted Ink** (#56647c): Primary, body, and supporting text.
- **Quiet Rule** (#d7dfec) and **Strong Rule** (#bac8db): Borders and dividers.
- **Dark counterparts:** Page #111827, surfaces #182337 / #202e44, text #f5f7fc / #d1d9e8 / #aebbd0, blue #7eacff, cyan #63c8f2, green #69d7a7, ochre #ffd76f, coral #ff9a79, and violet #b7a3ff.

### Named Rules
**The Signal-by-Role Rule.** Blue owns primary actions and interaction states; supporting hues identify categories and never compete for the main action.

**The Evidence-First Rule.** Keep project claims and artwork labels explicit and factual. Do not imply unverified outcomes, live demos, or research results.

## Typography

**Display Font:** Segoe UI Variable (with Segoe UI and sans-serif fallbacks)  
**Body Font:** Inter (with Segoe UI and sans-serif fallbacks)  
**Label/Mono Font:** JetBrains Mono (with Consolas and monospace fallbacks)

**Character:** Fluent's familiar system heading voice keeps the interface approachable and native-feeling. Inter carries longer descriptions, while JetBrains Mono is reserved for compact technical labels.

### Hierarchy
- **Display** (720, clamp 50–75px, 1.02 line-height): The profile introduction; reduced and rebalanced on narrow screens.
- **Headline** (700, clamp 34–60px, 1.06 line-height): Section headings.
- **Title** (650, approximately 20–28px, 1.2 line-height): Project and content-group titles.
- **Body** (400, 16px, 1.65 line-height): Explanations, project descriptions, and forms.
- **Label** (500, approximately 11px, 1.4 line-height): Compact metadata and technical details only.

### Named Rules
**The Three-Voice Rule.** Keep headings, readable body copy, and technical labels in their distinct typographic roles; do not use monospace as generic decoration.

## Layout

The main page shell is capped at 1240px with fluid horizontal gutters from 20px to 68px. The hero uses a generous two-column grid with a slightly wider text column; the project area is centered within a 1104px measure and uses three columns on wide screens, two at tablet widths, and one on narrow phones. Skills and certifications follow the same responsive grid behavior.

At 800px the hero and about sections become single-column layouts and navigation collapses behind a menu control. At 600px page gutters tighten, project filters wrap to multiple rows, forms stack, and section spacing contracts. Preserve clear focus, readable body measures, and access to the résumé, contact, and portfolio guide at every size.

## Elevation & Depth

Depth is restrained and stateful. Fine borders and shifts between page, white, and soft-blue surfaces organize content; soft shadows lift cards on hover and anchor floating controls. Avoid using shadow as a substitute for hierarchy.

### Shadow Vocabulary
- **Card** (`0 16px 38px rgba(30, 52, 94, 0.08)`): Hover and raised-card emphasis in the light theme; dark theme uses a lower-opacity black shadow.
- **Floating control** (`0 16px 32px rgba(23, 45, 80, 0.14)`): The persistent portfolio-guide action; dark theme increases the shadow's opacity.

### Named Rules
**The Quiet-Depth Rule.** Resting surfaces stay close to the page; reserve stronger elevation for hover, overlays, and floating actions.

## Shapes

Controls and the monogram use 10–12px radii, cards use 16px, and filter chips and the portfolio-guide action are pill-shaped. Thin full borders define surfaces; the hero illustration uses custom vector geometry, not a cropped or synthetic project screenshot.

## Components

### Buttons
- **Shape:** Rounded rectangles; 12px radius.
- **Primary:** Clear blue fill, white text, 49px minimum height, and `12px 19px` padding. In dark mode the text shifts to deep ink for contrast.
- **Secondary:** White/theme surface with a strong-rule border and ink text; hover introduces the blue action color.
- **Hover / Focus:** A small lift and soft shadow on hover; a 3px blue focus outline with 4px offset.

### Chips
- **Style:** Pill-shaped filters with a surface fill, soft ink, and a strong-rule border.
- **State:** The selected category uses the blue fill; unselected filters remain quiet and wrap on mobile.

### Cards / Containers
- **Corner Style:** 16px for content cards; subtle 1px rules.
- **Background:** White in light mode and raised navy surfaces in dark mode.
- **Shadow Strategy:** Minimal at rest; soft card shadow on hover.
- **Internal Padding:** About 20–23px for skill and project content, adapting to viewport width.

### Inputs / Fields
- **Style:** Theme surface, ink text, 1px strong-rule border, 10px radius, and at least 46px height.
- **Focus:** Blue border and visible 2px focus treatment.
- **Validation:** Required name, email, and message fields use native validation; submission opens a prefilled email draft and does not send or store the message.

### Navigation
- **Style:** Sticky, lightly translucent header with wordmark, compact links, theme toggle, and a blue contact action.
- **Mobile:** Main links collapse into an accessible menu; the portfolio-guide action reduces to a compact icon button.

### Portfolio Guide
- **Style:** A focused side drawer with labeled local answers and an optional configured backend.
- **Behavior:** Traps keyboard focus while open, closes with Escape, and returns focus to its trigger.

## Do's and Don'ts

### Do:
- **Do** keep education, project, repository, credential, and contact details grounded in editable data.
- **Do** retain visible labels for illustrative artwork and planned work.
- **Do** keep theme, navigation, project filters, details, and contact behavior accessible by keyboard.
- **Do** respect reduced-motion preferences and maintain clear contrast in both themes.

### Don't:
- **Don't** invent project outcomes, publications, metrics, or live demos.
- **Don't** present conceptual project artwork as a screenshot or model output.
- **Don't** let category colors compete with the primary blue action.
- **Don't** use gradient text, decorative glass, or monospace as a generic visual costume.
