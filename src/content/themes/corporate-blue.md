---
version: alpha
name: Corporate Blue
description: A trustworthy, conventional business system with a dependable blue, cool gray surfaces, soft layered shadows, and clear hierarchy.
colors:
  background: "#FFFFFF"
  surface: "#FFFFFF"
  surface-alt: "#F3F6FB"
  on-surface: "#0F1E36"
  on-surface-muted: "#51607A"
  outline: "#D8E0EC"
  primary: "#1554D1"
  on-primary: "#FFFFFF"
  secondary: "#0B7A5C"
  on-secondary: "#FFFFFF"
  inverse-surface: "#0F1E36"
  on-inverse-surface: "#FFFFFF"
typography:
  headline-display:
    fontFamily: IBM Plex Sans KR, Pretendard, system-ui, sans-serif
    fontSize: 56px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: IBM Plex Sans KR, Pretendard, system-ui, sans-serif
    fontSize: 36px
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: -0.01em
  headline-md:
    fontFamily: IBM Plex Sans KR, Pretendard, system-ui, sans-serif
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.45
    letterSpacing: 0em
  body-lg:
    fontFamily: IBM Plex Sans KR, Pretendard, system-ui, sans-serif
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: 0em
  body-md:
    fontFamily: IBM Plex Sans KR, Pretendard, system-ui, sans-serif
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: 0em
  body-sm:
    fontFamily: IBM Plex Sans KR, Pretendard, system-ui, sans-serif
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0em
  label-md:
    fontFamily: IBM Plex Sans KR, Pretendard, system-ui, sans-serif
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0em
rounded:
  sm: 4px
  md: 8px
  lg: 12px
  full: 9999px
spacing:
  xs: 4px
  sm: 12px
  md: 20px
  lg: 28px
  xl: 52px
  section: 96px
  gutter: 32px
  container: 1160px
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-in-out
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: 24px
    height: 48px
  button-primary-hover:
    backgroundColor: "#0F43AB"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    rounded: "{rounded.md}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: 28px
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 14px
    height: 48px
  input-placeholder:
    textColor: "{colors.on-surface-muted}"
  badge:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.primary}"
    rounded: "{rounded.sm}"
    padding: 10px
  section-alt:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.on-surface}"
site:
  nameKo: 코퍼레이트 블루
  summaryKo: 믿음직한 파랑과 부드러운 그림자. 회사·기관 사이트에서 흔히 보는 안정적인 스타일입니다.
  bestFor: 기업·기관 소개, 서비스 랜딩 페이지, 학교·학과 홈페이지
  tags: [밝은, 전문적인, 차분한]
  mode: light
  order: 10
  fontLinks:
    - https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+KR:wght@400;600;700&display=swap
  style:
    borderWidth: 1px
    borderStyle: solid
    buttonBorderColor: transparent
    shadowCard: "0 1px 2px rgba(15, 30, 54, 0.06), 0 8px 24px rgba(15, 30, 54, 0.08)"
    shadowButton: "0 1px 2px rgba(15, 30, 54, 0.2)"
    hoverLift: -1px
    headingTransform: none
    labelTransform: none
    pageBackground: none
    surfaceBlur: 0px
    mediaBackground: "linear-gradient(135deg, #DCE8FF, #F3F6FB)"
---

## Overview

Corporate Blue is the dependable business look: a confident blue, cool gray surfaces, softly elevated white cards, and a clear, predictable hierarchy. Nothing surprises, and that is the point. Visitors should trust the page at a glance. It suits company and institution sites, service landing pages, and school or department homepages. The signature move is clarity: one obvious primary action per screen, in blue.

## Colors

- **White (`{colors.background}`)** is the page and the card surface. **Cloud (`{colors.surface-alt}`)** is a cool gray for alternating bands and badges.
- **Navy Ink (`{colors.on-surface}`)** is the text color, a deep blue-black. **Slate (`{colors.on-surface-muted}`)** is for supporting text.
- **Trust Blue (`{colors.primary}`)** is used for primary buttons, links, and key icons. Its text is white.
- **Assurance Green (`{colors.secondary}`)** is for positive status, check marks, and success messages only.
- **Line (`{colors.outline}`)** draws card borders and dividers.
- **Inverse (`{colors.inverse-surface}`)** flips a band to Navy Ink with white text, typically the footer or the final call to action.

## Typography

IBM Plex Sans KR for both Hangul and Latin, a clear, slightly technical sans-serif. Headlines are weight 700 and moderately sized; this system does not shout. Body text is weight 400 at a comfortable 1.7 line-height.

Load the font from:

{{fontLinks}}

{{partial:korean-typography}}

## Layout

The container is `{spacing.container}` and sections use `{spacing.section}` vertical padding, alternating between White and Cloud bands. Use conventional, symmetrical layouts: a split hero, three-column feature grids, and centered section headings with a short supporting sentence. Consistency matters more than novelty, so repeat the same card and grid patterns across the page.

{{partial:responsive}}

## Elevation & Depth

Cards are softly elevated: `box-shadow: {{style.shadowCard}}`, a tight contact shadow plus a wide ambient one, both tinted navy, together with a `{{style.borderWidth}}` Line border. Buttons have a small shadow: `{{style.shadowButton}}`. On hover a card or button rises 1px (`translateY({{style.hoverLift}})`). Use only this one elevation level.

## Shapes

Moderately rounded and consistent: `{rounded.md}` for buttons and inputs, `{rounded.lg}` for cards and media. Badges use `{rounded.sm}`. Avoid pills and avoid sharp corners. Media placeholders are light blue gradients: `{{style.mediaBackground}}`.

## Motion & Micro-interaction

Standard and unobtrusive: `{motion.state-change.duration}` `{motion.state-change.timingFunction}` for color and shadow changes. No decorative animation. Honor `prefers-reduced-motion`.

## Voice & Content Strategy

- **Tone of voice:** Professional, clear, and reassuring. State benefits plainly and back them with numbers.
- **Korean register:** Polite 합니다체 throughout.
- **Button and action labels:** Clear outcomes, such as "도입 문의하기" or "자료 내려받기".
- **Proof:** Show customer counts, certifications, and partner names early on the page.

## Components

- **Buttons:** The primary button is solid Trust Blue with white text, `{components.button-primary.height}` tall, `{rounded.md}` corners, and a small shadow. On hover it darkens to `{components.button-primary-hover.backgroundColor}`. The secondary button is white with a Line border and Trust Blue text.
- **Cards:** White with a Line border, the soft two-layer shadow, `{rounded.lg}` corners, and `{components.card.padding}` padding.
- **Inputs:** White with a Line border; on focus the border turns Trust Blue with a 3px blue ring at 20% opacity.
- **Badges:** Small Cloud rectangles with Trust Blue text.
- **Navigation:** A white bar with a Line bottom border. Links are in Navy Ink and the primary button sits on the right.
- **Signature component:** A row of trust indicators directly under the hero, with customer logos or key statistics.

## Do's and Don'ts

- Do keep exactly one primary blue button per section.
- Do alternate White and Cloud bands to separate sections.
- Don't use Assurance Green for decoration; it means success.
- Don't use playful fonts, saturated gradients, or heavy shadows.
- Don't mix corner radii beyond the three defined levels.
{{partial:accessibility}}
