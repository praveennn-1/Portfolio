# Design System — Praveen's Developer Desk

You are building a personal developer portfolio and interactive desk workspace with a warm, tactile, matte paper-and-espresso visual identity (zero neon or glowing effects).

## Color Palette
- Primary: `#E38D6B` — warm terracotta/peach for headline emphasis, handwritten annotations, pushpins, and action cues
- Secondary: `#8FB3D9` — muted sky-slate blue for dashed stack outlines, left-edge accents, and subscribe action
- Background: `#25231F` — matte warm espresso-charcoal canvas
- Surface: `#312E28` — matte elevated cards, folder strips, and modals
- Surface Khaki: `#6A5E3B` — olive-khaki drawer folders and luggage tags
- Surface Clay: `#5E4337` — warm clay sticky notes
- Cream Highlight: `#EFECE6` — parchment featured banner & primary pill CTA (ink `#211F1B`)
- Sage Accent: `#C8D8BE` — soft sage active filter pills and `NEW` badges (ink `#21251E`)
- Text Primary: `#F2EFE9` — headings and primary body copy
- Text Secondary: `#A9A49A` — captions, helper text, and placeholders
- Border: `rgba(242, 239, 233, 0.11)` — subtle hairline card borders and dividers
- Success: `#8FB58A` — muted sage confirmation states (no neon glow)
- Warning: `#D4A359` — warm ochre indicator
- Error: `#C96A5B` — muted terracotta-red validation states

### Light Mode Tokens (`html.light`)
- Background: `#F3EFE6` — warm cream paper
- Surface: `#FBF9F4` — crisp card paper
- Text Primary: `#211F1B`
- Text Secondary: `#5C5850`
- Border: `rgba(33, 31, 27, 0.12)`

## Typography
- Font Family: `Plus Jakarta Sans` (UI & headings), `JetBrains Mono` (code, labels, keycaps), `Caveat` (handwritten italic desk annotations)
- Headings: bold/extrabold, tight tracking (`-0.02em`)
- Body: regular weight (`400`–`500`)
- Size Scale: 12 / 14 / 16 / 20 / 24 / 32 / 40 / 48px

## Spacing Scale
4px base unit. Use: 4, 8, 12, 16, 24, 32, 48, 64px.

## Border Radius
- Small (inputs, keycaps, chips): `8px`
- Medium (cards, sticky notes, folders): `12px`
- Large (featured banner, modals, desk canvas): `16px`
- Full (pills, buttons, tags): `9999px`

## Shadows (Matte Tactile Only — No Glows)
- Subtle: `0 2px 6px rgba(0, 0, 0, 0.22)`
- Medium: `0 8px 20px -6px rgba(0, 0, 0, 0.35)`
- Strong: `0 16px 36px -10px rgba(0, 0, 0, 0.45)`

## Component Patterns
- Buttons: pill-shaped (`9999px`), `8px 18px` to `10px 22px` padding, subtle lift (`-translate-y-0.5`) or opacity/border shift on hover — never glowing `box-shadow`.
- Inputs: `40px`–`44px` height, `12px 16px` padding, clean border highlight on focus (`#8FB3D9` / `#E38D6B`), no luminous halo.
- Cards: `20px`–`24px` padding, matte surface `#312E28`, 1px hairline border, subtle physical drop shadow, slight paper tilt (`±0.25deg` to `±1deg`) where appropriate.

## Rules
1. Never introduce colors outside this matte palette.
2. Never add glowing shadows (`0 0 20px rgba(...)`) or neon blur effects.
3. Always use the 4px spacing scale and consistent border radii per element type.
4. Maintain generous breathing room across the desk canvas and cards.
