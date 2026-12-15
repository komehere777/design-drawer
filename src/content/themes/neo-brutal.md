---
version: alpha
name: Neo Brutal
description: A loud system with thick black outlines, hard offset shadows, flat saturated color blocks, and square corners.
colors:
  background: "#FFFDF5"
  surface: "#FFFFFF"
  surface-alt: "#FFE66D"
  on-surface: "#000000"
  on-surface-muted: "#3A3A3A"
  outline: "#000000"
  primary: "#FF90E8"
  on-primary: "#000000"
  secondary: "#23C4B4"
  on-secondary: "#000000"
  inverse-surface: "#000000"
  on-inverse-surface: "#FFFDF5"
typography:
  headline-display:
    fontFamily: Space Grotesk, Pretendard Variable, Pretendard, sans-serif
    fontSize: 72px
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: -0.03em
  headline-lg:
    fontFamily: Space Grotesk, Pretendard Variable, Pretendard, sans-serif
    fontSize: 44px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Space Grotesk, Pretendard Variable, Pretendard, sans-serif
    fontSize: 24px
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Space Grotesk, Pretendard Variable, Pretendard, sans-serif
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.65
    letterSpacing: 0em
  body-md:
    fontFamily: Space Grotesk, Pretendard Variable, Pretendard, sans-serif
    fontSize: 17px
    fontWeight: 500
    lineHeight: 1.65
    letterSpacing: 0em
  body-sm:
    fontFamily: Space Grotesk, Pretendard Variable, Pretendard, sans-serif
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.6
    letterSpacing: 0em
  label-md:
    fontFamily: Space Grotesk, Pretendard Variable, Pretendard, sans-serif
    fontSize: 15px
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: 0.02em
rounded:
  sm: 0px
  md: 0px
  lg: 0px
  full: 9999px
spacing:
  xs: 4px
  sm: 12px
  md: 20px
  lg: 32px
  xl: 56px
  section: 104px
  gutter: 32px
  container: 1160px
motion:
  state-change:
    duration: 100ms
    delay: 0ms
    timingFunction: linear
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: 26px
    height: 54px
  button-primary-hover:
    backgroundColor: "#FF6FE0"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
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
    padding: 16px
    height: 54px
  input-placeholder:
    textColor: "{colors.on-surface-muted}"
  badge:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-secondary}"
    rounded: "{rounded.sm}"
    padding: 12px
  section-alt:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.on-surface}"
site:
  nameKo: 네오 브루탈리즘
  summaryKo: 굵은 검은 테두리와 딱딱한 그림자, 원색 블록으로 시선을 확 끕니다.
  bestFor: 행사·축제 페이지, 크리에이터 포트폴리오, 톡톡 튀는 동아리 소개
  tags: [밝은, 대담한, 개성 있는]
  mode: light
  order: 3
  fontLinks:
    - https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&display=swap
    - https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css
  style:
    borderWidth: 3px
    borderStyle: solid
    buttonBorderColor: "#000000"
    shadowCard: "6px 6px 0 #000000"
    shadowButton: "4px 4px 0 #000000"
    hoverLift: -3px
    headingTransform: none
    labelTransform: uppercase
    pageBackground: none
    surfaceBlur: 0px
    mediaBackground: "repeating-linear-gradient(45deg, #23C4B4 0 16px, #FFE66D 16px 32px)"
---

## Overview

Neo Brutal is loud on purpose. Every box has a thick black outline and a hard, unblurred shadow that makes it look like a sticker lifted off the page. Colors are flat and saturated, corners are square, and type is big and heavy. It suits event pages, creator portfolios, and clubs that want to be remembered. The signature move is the offset shadow: solid black, no blur, always down and to the right.

## Colors

- **Cream (`{colors.background}`)** is the page, a warm off-white that keeps the bright colors from glaring. Cards are pure white (`{colors.surface}`).
- **Black (`{colors.on-surface}`, `{colors.outline}`)** is used for all text, all borders, and all shadows.
- **Hot Pink (`{colors.primary}`)** fills the primary button and key highlights. Its text is black, never white.
- **Teal (`{colors.secondary}`)** fills badges, avatars, and secondary highlights, also with black text.
- **Sun Yellow (`{colors.surface-alt}`)** fills alternating section bands edge to edge.
- **Inverse (`{colors.inverse-surface}`)** flips a band to solid black with Cream text.

Use color as flat fills on whole blocks. Never use tints, gradients between colors, or transparency.

## Typography

Space Grotesk for Latin and digits, Pretendard for Hangul. Headlines are weight 700 with tight tracking and a compact 1.1 to 1.2 line-height. Body text is weight 500, heavier than usual, so it holds up next to thick borders. Labels and buttons are bold and uppercase (Latin only).

Load the fonts from:

{{fontLinks}}

{{partial:korean-typography}}

## Layout

The container is `{spacing.container}` with `{spacing.gutter}` side padding. Layouts are blocky and grid-like, with cards of equal size sitting in strict rows. Leave at least `{spacing.lg}` between cards so their offset shadows never touch a neighbor. Sections use `{spacing.section}` vertical padding, and alternating bands switch to Sun Yellow with a `{{style.borderWidth}}` black line above and below.

{{partial:responsive}}

## Elevation & Depth

Depth is a hard offset shadow, never a blur. Cards and media use `box-shadow: {{style.shadowCard}}`; buttons use `box-shadow: {{style.shadowButton}}`. On hover, an element moves up by 3px (`translateY({{style.hoverLift}})`), as if lifted; on press it moves down and to the right by the shadow distance and the shadow disappears, as if pushed flat.

## Shapes

Everything is square: buttons, cards, inputs, and images use `{rounded.md}`. Only avatars are circles. Every box has a `{{style.borderWidth}}` `{{style.borderStyle}}` black border, including buttons, inputs, badges, avatars, and images. Cards, buttons, and images also get the offset shadow; badges, avatars, and inputs at rest have the border only. Media placeholders are bold diagonal stripes: `{{style.mediaBackground}}`.

## Motion & Micro-interaction

Motion is fast and mechanical: `{motion.state-change.duration}` `{motion.state-change.timingFunction}`. Elements snap up on hover and slam down on press. No easing curves, no fades. Honor `prefers-reduced-motion` by removing the movement but keeping the color change.

## Voice & Content Strategy

- **Tone of voice:** Direct, energetic, and a little cheeky. Short sentences. Exclamation marks are allowed in headlines, at most one per screen.
- **Korean register:** Casual 해요체. Headlines can be punchy fragments ("모임 운영, 끝!").
- **Button and action labels:** Short, loud verb phrases, such as "지금 시작" or "신청하기".

## Components

- **Buttons:** The primary button is Hot Pink with black bold text, a 3px black border, and a `{{style.shadowButton}}` shadow, `{components.button-primary.height}` tall. On hover it becomes `{components.button-primary-hover.backgroundColor}` and lifts. The secondary button is white with the same border.
- **Cards:** White, 3px black border, `{{style.shadowCard}}` shadow, square corners, `{components.card.padding}` padding.
- **Inputs:** White with a 3px black border, `{components.input.height}` tall. On focus, add the button shadow.
- **Badges:** Teal rectangles with a black border and black uppercase text.
- **Navigation:** A bar with a 3px black bottom border. The call-to-action in the bar is a full primary button with its shadow.
- **Signature component:** A "sticker" label, a small rotated (-3deg) badge in Sun Yellow or Hot Pink placed on the corner of a card or image.

## Do's and Don'ts

- Do give every box a 3px black border, and give cards, buttons, and images a hard offset shadow.
- Do fill whole blocks with flat color.
- Don't blur any shadow, round any corner, or use any gradient between colors.
- Don't put white text on Hot Pink, Teal, or Sun Yellow; text on color is always black.
- Don't use thin (1px) lines anywhere.
{{partial:accessibility}}
