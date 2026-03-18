# Neobrutalist Design System

A design system and component library built on the visual DNA of the DLAI Learning Paths Skill Builder — expanded into a full brand buildout with 69+ components across 18 pages.

## What's Inside

**neobrutalist-ds.zip** contains a static export of the entire design system. Unzip and open any `.html` file in a browser, or serve locally.

### Quick Start

```bash
# Option 1: Serve locally (recommended)
unzip neobrutalist-ds.zip
cd out
npx serve .
# Open http://localhost:3000

# Option 2: Run the dev server (requires the source repo)
cd ~/Development/neobrutalist-ds
npm install
npm run dev
# Open http://localhost:3002
```

### Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page — brand overview, Three Rules, component preview, category grid |
| `/foundations` | Design tokens — colors, typography, spacing, shadows, borders |
| `/primitives` | Button, Badge, Input, Textarea, Select, Toggle, Chip, IconButton |
| `/cards` | Card variants, interactive states, colored shadows, StatCard, ArticleCard, ResourceCard, CourseListCard |
| `/navigation` | TabNav, Breadcrumbs, Pagination, Avatar |
| `/feedback` | LoadingSpinner, ProgressBar, ProgressDots, StepIndicator, Toast, Alert, EmptyState, Skeleton, AnnouncementBanner, ProgressRing |
| `/data-display` | RadarChart, DataTable, Timeline, MetricRow, CourseCarousel, LogoCloud, FeatureSlide |
| `/forms` | SelectableCard, RadioGroup, CheckboxGroup, SearchInput, TagInput, NewsletterSignup, FilterSidebar |
| `/overlays` | Modal, Dropdown, Tooltip |
| `/layout` | Container, Grid, Stack, SectionDivider |
| `/motion` | Reveal, Stagger, HoverLift, CountUp, ExpandCollapse |
| `/patterns` | Composed examples — Mini Wizard, Dashboard, Course Card, Search Results |
| `/experimental` | GrainOverlay, MarqueeStrip, TextScramble, GlitchText, BorderTracer, TiltCard, MagneticButton, ParticleField, CursorSpotlight, MorphingBlob, TypewriterLines, ShuffleGrid, ScrollProgress |
| `/mock-homepage` | Reimagined DLAI homepage — bold, asymmetric, navy hero, experimental flair |
| `/mock-homepage-faithful` | Faithful DLAI homepage — same structure as deeplearning.ai with neobrutalist treatment |

### The Three Rules

Every component follows three principles:

1. **2px Borders** — Every interactive surface has a thick dark border
2. **Offset Shadows** — Hard shadows that shift on interaction (small → medium → large)
3. **Translate on Interact** — Hover lifts the element, press sinks it. The shadow moves with the element.

### Design Tokens

Core palette: warm off-white (#F8F7F4), coral accent (#F65B66), teal secondary (#237B94), dark borders (#1A1A1A). Extended palette of 8 colors for data viz and categories. Dark mode supported via `[data-theme="dark"]` toggle.

### Tech Stack

- Next.js 16, React 19, TypeScript
- Tailwind CSS 4
- Lucide React (icons)
- Motion (framer-motion v12) for animations
- No backend, no AI SDK — pure presentation

### Source Code

`~/Development/neobrutalist-ds/`

Built from the DLAI Learning Paths Skill Builder's visual style, expanded and formalized into a standalone design system.
