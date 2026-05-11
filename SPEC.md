# Faceless YouTube Studio — SPEC.md

## 1. Concept & Vision

**What it does:** Automates the complete long-form faceless YouTube pipeline — niche research, script writing, AI voiceover, stock video assembly, thumbnail generation, and SEO metadata. Creators input a niche/topic and get a ready-to-upload video in under 20 minutes.

**What makes it different:** Short-form tools (AutoShorts, etc.) own TikTok/Shorts. Long-form is still 100% manual. This is the missing automation layer that converts a content creator's topic into a fully-produced 8-15 minute YouTube video — the format that actually builds real subscriber counts and ad revenue.

**Emotional tone:** Confident, creator-forward. Like having a silent production crew. Dark interface, premium feel.

---

## 2. Design Language

**Aesthetic:** Dark mode studio console — like DaVinci Resolve meets a modern SaaS dashboard. Deep charcoal backgrounds, sharp accent colors that signal action states.

**Color palette:**
- Background: `#0d0d0f`
- Surface: `#18181b`
- Border: `#27272a`
- Primary: `#7c3aed` (violet — creation/generation)
- Success: `#10b981` (emerald — upload complete)
- Warning: `#f59e0b` (amber)
- Danger: `#ef4444`
- Text: `#fafafa`
- Muted: `#71717a`

**Typography:**
- Headings: `Inter`, tight tracking, semibold
- Body: `Inter`, regular
- Mono: `JetBrains Mono` (for script previews)

**Spatial system:** 8px base grid. Generous internal padding on cards (24px). Tight action rows (12px).

**Motion:**
- Progress indicators during generation: smooth linear fills
- Card hover: `translateY(-2px)` + shadow lift, 150ms ease-out
- Modal: scale 0.95→1 + fade, 200ms
- Pipeline stage transitions: slide + fade, 300ms

---

## 3. Layout & Structure

**Page structure:**
```
[Top Nav] Logo | Dashboard | Pricing | Login
[Hero] — Dark, bold headline, CTA
[Feature Grid] — 3 columns showing the pipeline stages
[How It Works] — 4-step visual flow
[Demo Video Preview] — Sample output showcase
[Pricing] — 3 tiers
[Footer]
```

**Dashboard (app state when logged in):**
```
[Sidebar] Projects | Channel Stats | History | Settings
[Main] Current Project / Pipeline View
[Right Panel] Output Preview (video player + metadata)
```

**Responsive:** Desktop-first (this is a production tool). On mobile, show simplified single-column view.

---

## 4. Features & Interactions

### Core Pipeline (in order):

**Step 1 — Niche/Topic Input**
- User enters a topic or selects from curated niches (AI News, History, Science, Motivation, Tech Explained, True Crime, etc.)
- System generates 5 title options using keyword research
- User picks or refines title

**Step 2 — Script Generation**
- Claude API generates a structured script (8-12 min read)
- Sections: Hook (0-30s), Core Content (7-10min), Call to Action
- Word count displayed, estimated video length
- User can edit script inline before proceeding

**Step 3 — Voiceover Generation**
- ElevenLabs API converts script to natural voiceover
- Voice style options: narration, documentary, energetic, calm
- Preview playback before committing

**Step 4 — Video Assembly**
- Stock footage pulled from Pexels API based on script keywords
- Background music from approved royalty-free library
- Subtitles/captions auto-generated and burned in
- Output: MP4, 1080p

**Step 5 — Thumbnail Generation**
- AI-generated thumbnail using the title/script hook
- 3 variations to choose from
- Uses image generation API

**Step 6 — SEO Metadata**
- Auto-generated: title (SEO-optimized), description with timestamps, tags (top 10)
- User can edit all fields
- Copy to clipboard buttons

**Step 7 — Export/Publish**
- Download MP4 + thumbnail
- Export metadata as text file
- One-click copy all metadata

### Interactions:
- Each pipeline step has its own card that expands/collapses
- Active step pulses with a violet glow
- Completed steps show green checkmark
- Failed steps show red with retry button
- "Regenerate" button on each step to re-run with same input
- Keyboard shortcut: `Cmd+Enter` to advance pipeline

### Error states:
- API failure: Show error in-card with retry, don't block pipeline
- Empty script: Block advance to voiceover, show inline message
- Video assembly timeout: Offer regenerate or skip to thumbnail

### Empty state:
- New project: Show onboarding with 3 sample niches to try

---

## 5. Component Inventory

**NavBar**
- Logo (left), nav links (center), login/signup buttons (right)
- Transparent on hero, solid `#18181b` on scroll
- Mobile: hamburger menu

**HeroSection**
- Full-width dark gradient, bold `Inter` headline
- Subheadline in muted text
- Two CTAs: "Start Creating Free" (primary violet) and "Watch Demo" (outline)
- Background: subtle animated gradient mesh (CSS only, no video)

**FeatureCard**
- Icon (Lucide), title, description
- Hover: lift + border glow
- States: default, hover, active

**PipelineCard**
- Step number badge (violet circle)
- Title + status indicator
- Expand/collapse animation
- States: pending (muted), active (violet glow), complete (green check), error (red border)

**ScriptEditor**
- Textarea with `JetBrains Mono` font
- Word count, estimated read time (150 wpm)
- Character count
- Inline "Regenerate" button top-right

**AudioPlayer**
- Custom styled HTML5 audio player
- Waveform visualization (CSS bars)
- Play/pause, scrub, speed control (0.75x, 1x, 1.25x, 1.5x)
- Download button

**VideoPreview**
- HTML5 video player, 16:9 aspect
- Custom controls matching dark theme
- Thumbnail display below

**ThumbnailSelector**
- 3 thumbnail cards side by side
- Click to select, selected has violet border
- Hover shows enlarged preview

**MetadataForm**
- Title input, description textarea, tags as pill inputs
- Copy buttons per field
- "Copy All" button

**PricingCard**
- Tier name, price, feature list
- CTA button
- Popular tier has violet border + "Most Popular" badge

**Footer**
- Logo, nav links, social links
- Copyright

---

## 6. Technical Approach

**Framework:** Next.js 15 (App Router)
**Language:** TypeScript
**Styling:** Tailwind CSS v4
**Icons:** Lucide React
**Animation:** Framer Motion
**Video Player:** Native HTML5 (custom controls)
**State:** React useState/useReducer (no external state library for v1)

**API Integrations (simulated for v1, real in production):**
- Script generation: Claude API (or OpenAI GPT)
- Voice: ElevenLabs
- Stock video: Pexels API
- Image generation: DALL-E / Stable Diffusion

**Architecture:**
- Single-page app feel with Next.js routing
- `/` — Marketing landing page
- `/app` — Dashboard (protected, auth required)
- `/app/new` — New project pipeline
- `/app/history` — Past projects

**v1 Scope (this build):**
- Full marketing landing page (production-ready)
- Functional pipeline UI (steps 1-7)
- Script generation works (real API call)
- Stock video assembly: simulated with curated stock image URLs + CSS Ken Burns effect
- Thumbnail generation: real image generation API call
- Metadata auto-fill: real generation
- Download: simulated (real file download for thumbnail/metadata)

**Build and Deploy:**
- `vercel build && vercel deploy --prebuilt` 
- GitHub repo: `jeromeb4u/faceless-youtube-studio`