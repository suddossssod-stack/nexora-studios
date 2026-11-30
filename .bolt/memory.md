# Project memory

## Product intent & audience

- Business app for a service that sets up Discord and Minecraft servers for clients.
- Audience: potential customers/communities needing server setup; likely gaming-oriented.
- App has two main views: an animated landing/start screen and a business dashboard ("workspace").
- Venmo is used as a payment channel; Discord is both a service offered and a community/contact channel.

## Brand personality & voice

- Brand name used in build: "Nexora Studios" (assistant-generated; confirm with user).
- Tone: polished, production-grade, premium; not generic/cookie-cutter.

## Visual design & UX direction

- Landing screen: full-screen animated version of a user-provided reference photo; used as a living backdrop with glowing motion effects and clear branding.
- Primary CTA on landing: "Enter workspace" button that navigates to the business dashboard.
- Dashboard contents: Discord and Venmo service cards, ecosystem overview, community metrics, and connection placeholders awaiting real details.
- Responsive layout required; build targets mobile and desktop.
- UI stack: React + Vite, Tailwind CSS, Lucide React icons, `@/` path alias for imports. Avoid extra UI/icon packages unless explicitly requested.

## Decisions, constraints & rationale

- Animated landing built from a reference image as the hero instead of a static splash to make a strong first impression.
- Venmo/Discord details are currently placeholder states because the user said they will provide specifics in a following prompt.
- App was type-checked and production build verified successfully after initial build.

## Open questions & assumptions

- User still needs to provide actual Venmo handle/link and Discord invite/contact details.
- Reference photo source/path assumed available; confirm if it should be bundled or replaced.
- "Nexora Studios" name is inferred; not yet confirmed by user.
- Minecraft setup specifics (pricing, packages, process) not yet defined.
- Unclear whether dashboard needs routing (multi-page) or single-view state switching; currently implemented as view switching.