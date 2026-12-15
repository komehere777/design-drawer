---
version: alpha
name: Nature Organic
description: A calm, earthy system with moss green and clay on oat-colored paper, soft serif headlines, and large organic rounded shapes.
colors:
  background: "#F4F1E6"
  surface: "#FBFAF3"
  surface-alt: "#E5EAD6"
  on-surface: "#2A3326"
  on-surface-muted: "#566150"
  outline: "#CDD5BC"
  primary: "#3F6B3A"
  on-primary: "#FBFAF3"
  secondary: "#E0A070"
  on-secondary: "#2A1608"
  inverse-surface: "#2A3326"
  on-inverse-surface: "#F4F1E6"
typography:
  headline-display:
    fontFamily: Gowun Batang, Noto Serif KR, serif
    fontSize: 60px
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Gowun Batang, Noto Serif KR, serif
    fontSize: 38px
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: 0em
  headline-md:
    fontFamily: Gowun Batang, Noto Serif KR, serif
    fontSize: 23px
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: 0em
  body-lg:
    fontFamily: Gowun Dodum, Pretendard, system-ui, sans-serif
    fontSize: 19px
    fontWeight: 400
    lineHeight: 1.85
    letterSpacing: 0em
  body-md:
    fontFamily: Gowun Dodum, Pretendard, system-ui, sans-serif
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.85
    letterSpacing: 0em
  body-sm:
    fontFamily: Gowun Dodum, Pretendard, system-ui, sans-serif
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: 0em
  label-md:
    fontFamily: Gowun Dodum, Pretendard, system-ui, sans-serif
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: 0.02em
rounded:
  sm: 10px
  md: 20px
  lg: 40px
  full: 9999px
spacing:
  xs: 4px
  sm: 12px
  md: 22px
  lg: 32px
  xl: 60px
  section: 116px
  gutter: 32px
  container: 1100px
motion:
  state-change:
    duration: 300ms
    delay: 0ms
    timingFunction: ease
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: 30px
    height: 52px
  button-primary-hover:
    backgroundColor: "#32572E"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    rounded: "{rounded.full}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: 32px
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 18px
    height: 52px
  input-placeholder:
    textColor: "{colors.on-surface-muted}"
  badge:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.primary}"
    rounded: "{rounded.full}"
    padding: 14px
  section-alt:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.on-surface}"
site:
  nameKo: 네이처 오가닉
  summaryKo: 이끼색과 흙색, 부드러운 명조와 둥근 모양으로 자연스럽고 편안하게 만듭니다.
  bestFor: 카페·식당, 친환경 브랜드, 요가·명상, 여행·캠핑 모임
  tags: [밝은, 따뜻한, 차분한, 감성적인]
  mode: light
  order: 11
  fontLinks:
    - https://fonts.googleapis.com/css2?family=Gowun+Batang:wght@400;700&family=Gowun+Dodum&display=swap
  style:
    borderWidth: 0px
    borderStyle: solid
    buttonBorderColor: transparent
    shadowCard: "0 8px 28px rgba(42, 51, 38, 0.08)"
    shadowButton: none
    hoverLift: -2px
    headingTransform: none
    labelTransform: none
    pageBackground: "radial-gradient(700px 480px at 100% 0%, rgba(63, 107, 58, 0.12), transparent 70%), radial-gradient(600px 420px at 0% 30%, rgba(224, 160, 112, 0.14), transparent 70%)"
    surfaceBlur: 0px
    mediaBackground: "linear-gradient(150deg, #B9C9A2, #E6D3B3)"
---

## Overview

Nature Organic is calm and earthy. Moss green and warm clay sit on an oat-colored page, headlines are set in a soft, handwritten-feeling serif, and shapes are large and rounded like pebbles and leaves. It suits cafes and restaurants, sustainable brands, yoga and meditation, and travel or camping groups. The signature move is the organic shape: images and cards with very large radii, sometimes uneven, as if cut by hand.

## Colors

- **Oat (`{colors.background}`)** is the page, with soft washes of green and clay light in the corners: `{{style.pageBackground}}`. **Rice Paper (`{colors.surface}`)** is slightly lighter for cards.
- **Sage (`{colors.surface-alt}`)** is a pale green for alternating bands and badges.
- **Bark (`{colors.on-surface}`)** is a deep green-brown for text instead of black. **Lichen (`{colors.on-surface-muted}`)** is for supporting text.
- **Moss (`{colors.primary}`)** is used for the primary button, links, and key marks. Its text is Rice Paper.
- **Clay (`{colors.secondary}`)** is a warm terracotta-peach for avatars, highlights, and small decorative shapes, with dark brown text.
- **Twig (`{colors.outline}`)** is for the rare divider. Most components have no border.
- **Inverse (`{colors.inverse-surface}`)** flips a band to Bark with Oat text.

## Typography

Headlines use Gowun Batang, a gentle Korean serif, at weight 700. Body text and labels use Gowun Dodum, its rounded sans-serif companion, which has a single weight (400); never apply bold to it. Line-height is very open (1.85) for an unhurried rhythm.

Load the fonts from:

{{fontLinks}}

{{partial:korean-typography}}

## Layout

The container is `{spacing.container}` and sections use `{spacing.section}` vertical padding. Layouts breathe: wide margins, text blocks no wider than 600px, and images given plenty of room. Let rounded image shapes overlap section boundaries slightly, and alternate Oat and Sage bands softly. Avoid dense grids; show three items where another system would show six.

{{partial:responsive}}

## Elevation & Depth

Depth is soft and natural, like an object resting on paper: `box-shadow: {{style.shadowCard}}`, wide, faint, and tinted green-brown. Cards have no border (`{{style.borderWidth}}`). On hover a card or button rises 2px (`translateY({{style.hoverLift}})`). Never use hard or dark shadows.

## Shapes

Large and soft: `{rounded.lg}` for cards and media, `{rounded.md}` for inputs, and `{rounded.full}` for buttons and badges. Feature images may use an uneven organic radius such as `60% 40% 55% 45% / 50% 55% 45% 50%`. Media placeholders are sage-to-sand gradients: `{{style.mediaBackground}}`. Decorative leaf and pebble shapes in Sage or Clay may sit behind content.

## Motion & Micro-interaction

Slow and gentle: `{motion.state-change.duration}` `{motion.state-change.timingFunction}`. Elements fade and settle; nothing snaps. Honor `prefers-reduced-motion`.

## Voice & Content Strategy

- **Tone of voice:** Gentle, sincere, and sensory. Describe textures, seasons, and places.
- **Korean register:** Soft 해요체. Headlines can read like a line from a letter.
- **Button and action labels:** Warm invitations, such as "천천히 둘러보기" or "예약하러 가기".

## Components

- **Buttons:** The primary button is a Moss pill with Rice Paper text, `{components.button-primary.height}` tall and generously padded, with no shadow. On hover it deepens to `{components.button-primary-hover.backgroundColor}`. The secondary button is a Rice Paper pill with a thin Twig border and Moss text.
- **Cards:** Rice Paper with no border, a very large `{rounded.lg}` radius, a soft tinted shadow, and `{components.card.padding}` padding.
- **Inputs:** Rice Paper with a 1px Twig border and `{rounded.md}` corners.
- **Badges:** Sage pills with Moss text.
- **Navigation:** Simple and airy; a centered logo or a floating pill both work.
- **Signature component:** An image in an organic blob shape with a small Clay circle overlapping one corner.

## Do's and Don'ts

- Do use large radii and soft tinted shadows everywhere.
- Do leave generous space around text and images.
- Don't use pure black, pure white, or cool grays.
- Don't use hard borders, square corners, or dense six-item grids.
- Don't apply bold to Gowun Dodum body text.
{{partial:accessibility}}
