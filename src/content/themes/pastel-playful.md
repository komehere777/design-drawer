---
version: alpha
name: Pastel Playful
description: A friendly, bouncy system with candy pastels, very round shapes, a chunky display font, and soft colored shadows.
colors:
  background: "#FFF7FB"
  surface: "#FFFFFF"
  surface-alt: "#EAF4FF"
  on-surface: "#35294A"
  on-surface-muted: "#6A5F80"
  outline: "#E9D9F5"
  primary: "#6F4EF6"
  on-primary: "#FFFFFF"
  secondary: "#FFC93C"
  on-secondary: "#35294A"
  inverse-surface: "#35294A"
  on-inverse-surface: "#FFF7FB"
typography:
  headline-display:
    fontFamily: Jua, Pretendard Variable, Pretendard, sans-serif
    fontSize: 68px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Jua, Pretendard Variable, Pretendard, sans-serif
    fontSize: 42px
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: 0em
  headline-md:
    fontFamily: Jua, Pretendard Variable, Pretendard, sans-serif
    fontSize: 24px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0em
  body-lg:
    fontFamily: Pretendard Variable, Pretendard, system-ui, sans-serif
    fontSize: 19px
    fontWeight: 500
    lineHeight: 1.7
    letterSpacing: 0em
  body-md:
    fontFamily: Pretendard Variable, Pretendard, system-ui, sans-serif
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.7
    letterSpacing: 0em
  body-sm:
    fontFamily: Pretendard Variable, Pretendard, system-ui, sans-serif
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.6
    letterSpacing: 0em
  label-md:
    fontFamily: Pretendard Variable, Pretendard, system-ui, sans-serif
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: 0em
rounded:
  sm: 10px
  md: 18px
  lg: 32px
  full: 9999px
spacing:
  xs: 4px
  sm: 12px
  md: 20px
  lg: 28px
  xl: 52px
  section: 100px
  gutter: 28px
  container: 1100px
motion:
  state-change:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.34, 1.56, 0.64, 1)
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: 28px
    height: 54px
  button-primary-hover:
    backgroundColor: "#5A3AE0"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    rounded: "{rounded.full}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: 30px
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 18px
    height: 54px
  input-placeholder:
    textColor: "{colors.on-surface-muted}"
  badge:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-secondary}"
    rounded: "{rounded.full}"
    padding: 14px
  section-alt:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.on-surface}"
site:
  nameKo: 파스텔 플레이풀
  summaryKo: 사탕 같은 파스텔 색과 동글동글한 모양으로 친근하고 귀엽게 만듭니다.
  bestFor: 어린이·교육 서비스, 취미 모임, 캐릭터·굿즈 소개
  tags: [밝은, 귀여운, 따뜻한]
  mode: light
  order: 6
  fontLinks:
    - https://fonts.googleapis.com/css2?family=Jua&display=swap
    - https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css
  style:
    borderWidth: 2px
    borderStyle: solid
    buttonBorderColor: transparent
    shadowCard: "0 10px 0 rgba(124, 92, 255, 0.14)"
    shadowButton: "0 6px 0 #4930B8"
    hoverLift: -3px
    headingTransform: none
    labelTransform: none
    pageBackground: "radial-gradient(520px 360px at 8% 4%, rgba(255, 201, 60, 0.28), transparent 70%), radial-gradient(560px 380px at 96% 10%, rgba(124, 92, 255, 0.18), transparent 70%)"
    surfaceBlur: 0px
    mediaBackground: "linear-gradient(135deg, #FFD6EC, #D6E8FF)"
---

## Overview

Pastel Playful is friendly and bouncy. It uses candy pastels, very round corners, a chunky rounded display font, and soft colored shadows that make buttons and cards look like toys you can press. It suits kids' and education services, hobby groups, and character or merchandise pages. The signature move is the "squishy" button: a pill with a solid darker ledge under it that compresses on press.

## Colors

- **Cotton Pink (`{colors.background}`)** is the page, a barely-pink white, with two soft blobs of yellow and violet light in the top corners: `{{style.pageBackground}}`. Cards are white (`{colors.surface}`).
- **Sky (`{colors.surface-alt}`)** is a pale blue for alternating bands.
- **Grape Ink (`{colors.on-surface}`)** is a deep purple for all text instead of black. **Soft Grape (`{colors.on-surface-muted}`)** is for supporting text.
- **Violet (`{colors.primary}`)** fills the primary button with white text and is the main accent.
- **Sunny (`{colors.secondary}`)** fills badges, avatars, and highlights with Grape Ink text.
- **Lilac Line (`{colors.outline}`)** draws the 2px borders.
- **Inverse (`{colors.inverse-surface}`)** flips a band to Grape Ink with Cotton Pink text.

## Typography

Headlines use Jua, a rounded Korean display font with a single weight (400); never apply bold to it. Body text uses Pretendard at weight 500, slightly heavier than usual, so it sits comfortably next to the chunky headlines. Buttons and labels use Pretendard at 700.

Load the fonts from:

{{fontLinks}}

{{partial:korean-typography}}

## Layout

The container is `{spacing.container}`. Sections use `{spacing.section}` vertical padding. Layouts are centered and symmetrical, with plenty of room around rounded cards. Let decorative blobs, dots, and stars peek out from behind cards and images, but keep them behind content and out of the reading path.

{{partial:responsive}}

## Elevation & Depth

Depth is a soft, solid "ledge" instead of a blur. Cards use `box-shadow: {{style.shadowCard}}`, a tinted ledge directly below. The primary button uses `box-shadow: {{style.shadowButton}}`, a darker violet ledge. On hover an element rises 3px (`translateY({{style.hoverLift}})`); on press it moves down by the ledge height and the ledge disappears.

## Shapes

Everything is round: `{rounded.lg}` for cards and media, `{rounded.md}` for inputs, and `{rounded.full}` for buttons and badges. Borders are `{{style.borderWidth}}` in Lilac Line. Media placeholders are pink-to-blue gradients: `{{style.mediaBackground}}`. Icons are simple filled shapes with round ends.

## Motion & Micro-interaction

Motion is springy: `{motion.state-change.duration}` with the overshoot curve `{motion.state-change.timingFunction}`. Buttons bounce slightly on hover and squash on press. Remove the movement under `prefers-reduced-motion` and keep color changes only.

## Voice & Content Strategy

- **Tone of voice:** Cheerful, encouraging, and simple. Talk like a kind friend.
- **Korean register:** Friendly 해요체 ("같이 시작해요"). Short words over formal ones.
- **Button and action labels:** Warm invitations, such as "같이 해요" or "구경하러 가기".
- **Emoji:** At most one per headline, and never as the only way to convey meaning.

## Components

- **Buttons:** The primary button is a Violet pill with white bold text and a solid darker ledge, `{components.button-primary.height}` tall. On hover it becomes `{components.button-primary-hover.backgroundColor}` and rises. The secondary button is a white pill with a 2px Lilac Line border and Violet text.
- **Cards:** White with a 2px Lilac Line border, `{rounded.lg}` corners, a tinted ledge shadow, and `{components.card.padding}` padding.
- **Inputs:** White with a 2px Lilac Line border and `{rounded.md}` corners, `{components.input.height}` tall.
- **Badges:** Sunny pills with Grape Ink bold text.
- **Navigation:** A floating pill-shaped bar works best.
- **Signature component:** A sticker-like badge tilted a few degrees on the corner of a card or image.

## Do's and Don'ts

- Do round every corner generously and keep shadows as solid ledges.
- Do use Grape Ink for text instead of black.
- Don't apply bold or italics to the Jua display font.
- Don't use sharp corners, thin gray lines, or dark gray shadows.
- Don't use more than three pastel colors in one section.
{{partial:accessibility}}
