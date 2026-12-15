---
version: alpha
name: Retro Y2K
description: A nostalgic turn-of-the-millennium system with glossy blue-violet gradients, chunky 3D buttons, navy outlines, and a techno display font.
colors:
  background: "#E6EAFF"
  surface: "#FFFFFF"
  surface-alt: "#D3DBFF"
  on-surface: "#1B1464"
  on-surface-muted: "#48428F"
  outline: "#1B1464"
  primary: "#3D5AFE"
  on-primary: "#FFFFFF"
  secondary: "#FF7AE0"
  on-secondary: "#1B1464"
  inverse-surface: "#1B1464"
  on-inverse-surface: "#E6EAFF"
typography:
  headline-display:
    fontFamily: Gugi, Pretendard Variable, Pretendard, sans-serif
    fontSize: 64px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Gugi, Pretendard Variable, Pretendard, sans-serif
    fontSize: 40px
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: 0em
  headline-md:
    fontFamily: Gugi, Pretendard Variable, Pretendard, sans-serif
    fontSize: 23px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0em
  body-lg:
    fontFamily: Pretendard Variable, Pretendard, system-ui, sans-serif
    fontSize: 18px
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
    fontSize: 15px
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: 0.02em
rounded:
  sm: 6px
  md: 12px
  lg: 20px
  full: 9999px
spacing:
  xs: 4px
  sm: 12px
  md: 20px
  lg: 28px
  xl: 52px
  section: 100px
  gutter: 28px
  container: 1120px
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: 28px
    height: 52px
  button-primary-hover:
    backgroundColor: "#2F49E6"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.full}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: 26px
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 16px
    height: 52px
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
  nameKo: 레트로 Y2K
  summaryKo: 2000년대 초 감성. 반짝이는 파랑·보라 그라데이션과 입체 버튼이 특징입니다.
  bestFor: 음악·게임 동아리, 팬 페이지, 이벤트·굿즈 홍보
  tags: [밝은, 레트로, 개성 있는]
  mode: light
  order: 9
  fontLinks:
    - https://fonts.googleapis.com/css2?family=Gugi&display=swap
    - https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css
  style:
    borderWidth: 2px
    borderStyle: solid
    buttonBorderColor: "#1B1464"
    shadowCard: "0 6px 0 #1B1464"
    shadowButton: "0 4px 0 #1B1464, inset 0 2px 0 rgba(255, 255, 255, 0.45)"
    hoverLift: -2px
    headingTransform: none
    labelTransform: uppercase
    pageBackground: "linear-gradient(180deg, #E6EAFF 0%, #D9F3FF 45%, #F3DDFF 100%)"
    surfaceBlur: 0px
    mediaBackground: "linear-gradient(135deg, #7AA2FF 0%, #C9A7FF 50%, #FF9BE6 100%)"
---

## Overview

Retro Y2K brings back the optimistic, glossy look of the early 2000s web: icy blue-to-violet gradients, chunky pill buttons that look pressable, navy outlines around everything, and a techno display font. It suits music and gaming clubs, fan pages, and event or merchandise promotions. The signature move is the glossy 3D button: a saturated pill with a navy outline, a solid navy ledge under it, and a white highlight along its top edge.

## Colors

- **Ice (`{colors.background}`)** is the page base, under a vertical gradient that drifts from ice blue to cyan to lilac: `{{style.pageBackground}}`. Cards are white (`{colors.surface}`).
- **Periwinkle (`{colors.surface-alt}`)** fills alternating bands.
- **Navy (`{colors.on-surface}`, `{colors.outline}`)** is used for all text, outlines, and ledges instead of black. **Dusk (`{colors.on-surface-muted}`)** is for supporting text.
- **Electric Blue (`{colors.primary}`)** fills the primary button with white text.
- **Bubblegum (`{colors.secondary}`)** fills badges, avatars, and stickers with Navy text.
- **Inverse (`{colors.inverse-surface}`)** flips a band to Navy with Ice text.

Gradients are allowed and encouraged on media and decorative shapes: `{{style.mediaBackground}}`.

## Typography

Headlines use Gugi, a geometric Korean display font with a retro-futuristic feel and a single weight (400); never bold it. Body text uses Pretendard at weight 500. Labels are Pretendard 700 and uppercase for Latin.

Load the fonts from:

{{fontLinks}}

{{partial:korean-typography}}

## Layout

The container is `{spacing.container}` and sections use `{spacing.section}` vertical padding. Layouts feel like desktop windows and stickers arranged on a screen: rounded cards with outlines, slightly playful offsets, and decorative stars, sparkles, and pill shapes in the margins. Keep text blocks simple and centered or left-aligned inside those cards.

{{partial:responsive}}

## Elevation & Depth

Depth is a solid navy ledge. Cards use `box-shadow: {{style.shadowCard}}`. Buttons use `box-shadow: {{style.shadowButton}}`, a ledge plus a glossy white inner highlight. On hover an element rises 2px (`translateY({{style.hoverLift}})`); on press it drops by the ledge height and the ledge disappears.

## Shapes

Rounded and bubbly: `{rounded.lg}` for cards and media, `{rounded.md}` for inputs, `{rounded.full}` for buttons and badges. Every box has a `{{style.borderWidth}}` `{{style.borderStyle}}` Navy outline. Decorative four-point sparkles and stars are part of the shape language.

## Motion & Micro-interaction

Motion is quick and tactile: `{motion.state-change.duration}` `{motion.state-change.timingFunction}`. Buttons press down physically. Sparkles may twinkle (opacity only) on a slow loop. Remove movement under `prefers-reduced-motion`.

## Voice & Content Strategy

- **Tone of voice:** Upbeat, nostalgic, and fun. A little internet slang is fine.
- **Korean register:** Casual 해요체. Short, excited headlines.
- **Button and action labels:** Playful verb phrases, such as "입장하기" or "지금 참여!".
- **Labels:** Uppercase Latin words such as `NEW`, `HOT`, and `ver 2.0` fit the era.

## Components

- **Buttons:** The primary button is an Electric Blue pill with white bold text, a 2px Navy outline, a Navy ledge, and a white top highlight, `{components.button-primary.height}` tall. On hover it deepens to `{components.button-primary-hover.backgroundColor}`. The secondary button is a white pill with the same outline.
- **Cards:** White with a 2px Navy outline, `{rounded.lg}` corners, a Navy ledge, and `{components.card.padding}` padding. A card may have a "window title bar" strip across its top.
- **Inputs:** White with a 2px Navy outline and `{rounded.md}` corners.
- **Badges:** Bubblegum pills with Navy uppercase text.
- **Navigation:** A floating pill bar with an outline and ledge.
- **Signature component:** A desktop-window card with a title bar that has three small circles and a title, wrapping an image or a feature.

## Do's and Don'ts

- Do outline every box in Navy and give it a solid ledge.
- Do use glossy gradients on images, shapes, and decorations.
- Don't use black or gray; the dark color is always Navy.
- Don't use blurred drop shadows or flat, borderless cards.
- Don't bold or italicize the Gugi display font.
{{partial:accessibility}}
