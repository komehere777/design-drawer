---
version: alpha
name: Glass Soft
description: A dark, atmospheric system of frosted translucent panels floating over blurred color fields, with soft pill shapes.
colors:
  background: "#0B1020"
  surface: "rgba(255, 255, 255, 0.08)"
  surface-alt: "rgba(255, 255, 255, 0.04)"
  on-surface: "#F4F6FF"
  on-surface-muted: "#B7BEDB"
  outline: "rgba(255, 255, 255, 0.2)"
  primary: "#9AA8FF"
  on-primary: "#0B1020"
  secondary: "#5EEAD4"
  on-secondary: "#06281F"
  inverse-surface: "#EEF1FF"
  on-inverse-surface: "#0B1020"
typography:
  headline-display:
    fontFamily: Plus Jakarta Sans, Pretendard Variable, Pretendard, sans-serif
    fontSize: 66px
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: -0.03em
  headline-lg:
    fontFamily: Plus Jakarta Sans, Pretendard Variable, Pretendard, sans-serif
    fontSize: 40px
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Plus Jakarta Sans, Pretendard Variable, Pretendard, sans-serif
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Plus Jakarta Sans, Pretendard Variable, Pretendard, sans-serif
    fontSize: 19px
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: 0em
  body-md:
    fontFamily: Plus Jakarta Sans, Pretendard Variable, Pretendard, sans-serif
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: 0em
  body-sm:
    fontFamily: Plus Jakarta Sans, Pretendard Variable, Pretendard, sans-serif
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0em
  label-md:
    fontFamily: Plus Jakarta Sans, Pretendard Variable, Pretendard, sans-serif
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0em
rounded:
  sm: 8px
  md: 14px
  lg: 24px
  full: 9999px
spacing:
  xs: 4px
  sm: 12px
  md: 20px
  lg: 28px
  xl: 56px
  section: 112px
  gutter: 32px
  container: 1120px
motion:
  state-change:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: 26px
    height: 50px
  button-primary-hover:
    backgroundColor: "#B9C3FF"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.full}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: 28px
  input:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 16px
    height: 50px
  input-placeholder:
    textColor: "{colors.on-surface-muted}"
  badge:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.secondary}"
    rounded: "{rounded.full}"
    padding: 14px
  section-alt:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.on-surface}"
site:
  nameKo: 글래스 소프트
  summaryKo: 어두운 배경 위에 반투명 유리판이 떠 있는 듯한 몽환적인 스타일입니다.
  bestFor: 앱·AI 서비스 소개, 음악·영상 포트폴리오, 미래적인 분위기
  tags: [어두운, 감성적인, 미래적인]
  mode: dark
  order: 4
  fontLinks:
    - https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700&display=swap
    - https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css
  style:
    borderWidth: 1px
    borderStyle: solid
    buttonBorderColor: transparent
    shadowCard: "0 12px 40px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.18)"
    shadowButton: "0 8px 28px rgba(154, 168, 255, 0.35)"
    hoverLift: -2px
    headingTransform: none
    labelTransform: none
    pageBackground: "radial-gradient(900px 600px at 12% 0%, rgba(124, 92, 255, 0.45), transparent 65%), radial-gradient(800px 600px at 95% 18%, rgba(45, 212, 191, 0.28), transparent 60%), radial-gradient(900px 700px at 50% 100%, rgba(236, 72, 153, 0.22), transparent 65%)"
    surfaceBlur: 18px
    mediaBackground: "linear-gradient(135deg, rgba(154, 168, 255, 0.55), rgba(94, 234, 212, 0.35))"
---

## Overview

Glass Soft is atmospheric and calm. A deep navy page carries large, blurred fields of violet, teal, and pink light, and every panel on top is a sheet of frosted glass, translucent and softly outlined, blurring whatever sits behind it. It suits app and AI product pages, music and video portfolios, and anything that should feel futuristic without feeling cold. The signature move is the frosted panel: a translucent fill, a backdrop blur, a hairline light border, and a faint highlight along the top edge.

## Colors

- **Deep Navy (`{colors.background}`)** is the base. On top of it sit three large radial light fields in violet, teal, and pink: `{{style.pageBackground}}`.
- **Glass (`{colors.surface}`)** is white at 8% opacity for cards and the navigation capsule. **Faint Glass (`{colors.surface-alt}`)** is white at 4% for alternating bands and inputs.
- **Mist White (`{colors.on-surface}`)** is the text color. **Haze (`{colors.on-surface-muted}`)** is for supporting text.
- **Periwinkle (`{colors.primary}`)** fills the primary button with Deep Navy text.
- **Mint (`{colors.secondary}`)** is for badges, avatars, and small highlights.
- **Edge (`{colors.outline}`)** is white at 20%, the light border on every glass panel.
- **Inverse (`{colors.inverse-surface}`)** is a near-white band with Deep Navy text, used once for the final call to action.

## Typography

Plus Jakarta Sans for Latin, Pretendard for Hangul. Headlines are weight 700 with tight tracking; body is weight 400. Keep text bright (Mist White) on glass and never place small text directly over the brightest part of a light field without a glass panel behind it.

Load the fonts from:

{{fontLinks}}

{{partial:korean-typography}}

## Layout

The container is `{spacing.container}`. Sections use `{spacing.section}` vertical padding and float freely over the continuous background. Do not give sections their own opaque backgrounds. Group content into glass cards with `{spacing.lg}` gaps so the background glows through the gutters. Center hero content, and prefer a floating capsule navigation.

{{partial:responsive}}

## Elevation & Depth

Depth comes from translucency and blur. Every glass panel uses `backdrop-filter: blur({{style.surfaceBlur}})`, a `{{style.borderWidth}}` border in `{colors.outline}`, and `box-shadow: {{style.shadowCard}}`, a soft dark drop shadow plus an inset top highlight. The primary button glows: `box-shadow: {{style.shadowButton}}`. Provide a solid fallback background of `#1A2036` where `backdrop-filter` is unsupported.

## Shapes

Shapes are soft and generous: `{rounded.lg}` for cards and media, `{rounded.md}` for inputs, and `{rounded.full}` for buttons, badges, and the navigation capsule. Media placeholders are translucent gradients: `{{style.mediaBackground}}`.

## Motion & Micro-interaction

Motion is smooth and floaty: `{motion.state-change.duration}` with `{motion.state-change.timingFunction}`. Buttons and cards rise by 2px on hover (`translateY({{style.hoverLift}})`). The background light fields may drift very slowly (60 seconds or longer per cycle). Disable all movement under `prefers-reduced-motion`.

## Voice & Content Strategy

- **Tone of voice:** Calm, confident, and a little dreamy. Fewer words, more space.
- **Korean register:** Soft 해요체. Headlines are short and declarative.
- **Button and action labels:** Short verb phrases, such as "시작하기" or "더 알아보기".

## Components

- **Buttons:** The primary button is a Periwinkle pill with Deep Navy text and a soft glow, `{components.button-primary.height}` tall. On hover it brightens to `{components.button-primary-hover.backgroundColor}`. The secondary button is a glass pill with an Edge border and Mist White text.
- **Cards:** Glass fill, backdrop blur, Edge border, `{rounded.lg}` corners, `{components.card.padding}` padding.
- **Inputs:** Faint Glass fill with an Edge border and `{rounded.md}` corners.
- **Badges:** Glass pills with Mint text.
- **Navigation:** A floating glass capsule, inset from the screen edges.
- **Signature component:** A glowing orb or gradient blob behind the hero preview, blurred heavily so it reads as light, not as a shape.

## Do's and Don'ts

- Do put text on a glass panel whenever the background behind it is busy.
- Do keep the glass fill at or below 10% opacity so the background shows through.
- Don't use opaque cards or opaque section backgrounds, except the single inverse band.
- Don't use sharp corners or thick borders.
- Don't stack glass on glass more than two layers deep.
{{partial:accessibility}}
