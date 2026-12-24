---
version: alpha
name: Bento Tech
description: A precise dark system for software products with near-black surfaces, hairline borders, a faint grid, a white primary button, and one violet glow.
colors:
  background: "#09090B"
  surface: "#131316"
  surface-alt: "#0E0E11"
  on-surface: "#FAFAFA"
  on-surface-muted: "#A1A1AA"
  outline: "#2A2A30"
  primary: "#FAFAFA"
  on-primary: "#09090B"
  secondary: "#A78BFA"
  on-secondary: "#12062E"
  inverse-surface: "#FAFAFA"
  on-inverse-surface: "#09090B"
typography:
  headline-display:
    fontFamily: Geist, Pretendard Variable, Pretendard, sans-serif
    fontSize: 68px
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Geist, Pretendard Variable, Pretendard, sans-serif
    fontSize: 40px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.03em
  headline-md:
    fontFamily: Geist, Pretendard Variable, Pretendard, sans-serif
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Geist, Pretendard Variable, Pretendard, sans-serif
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: -0.01em
  body-md:
    fontFamily: Geist, Pretendard Variable, Pretendard, sans-serif
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: 0em
  body-sm:
    fontFamily: Geist, Pretendard Variable, Pretendard, sans-serif
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0em
  label-md:
    fontFamily: Geist, Pretendard Variable, Pretendard, sans-serif
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: 0em
rounded:
  sm: 6px
  md: 10px
  lg: 16px
  full: 9999px
spacing:
  xs: 4px
  sm: 10px
  md: 16px
  lg: 20px
  xl: 48px
  section: 112px
  gutter: 28px
  container: 1140px
motion:
  state-change:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: 20px
    height: 42px
  button-primary-hover:
    backgroundColor: "#D4D4D8"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: 24px
  input:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 14px
    height: 42px
  input-placeholder:
    textColor: "{colors.on-surface-muted}"
  badge:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.secondary}"
    rounded: "{rounded.full}"
    padding: 12px
  section-alt:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.on-surface}"
site:
  nameKo: 벤토 테크
  summaryKo: 검은 바탕에 가는 선과 격자. 요즘 개발 도구·AI 서비스 사이트에서 자주 보는 정밀한 스타일입니다.
  bestFor: 개발 도구·SaaS·AI 서비스 소개, 개발자 포트폴리오, 해커톤 프로젝트
  tags: [어두운, 기술적인, 전문적인]
  mode: dark
  order: 12
  fontLinks:
    - https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&display=swap
    - https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css
  style:
    borderWidth: 1px
    borderStyle: solid
    buttonBorderColor: transparent
    shadowCard: "inset 0 1px 0 rgba(255, 255, 255, 0.06)"
    shadowButton: none
    hoverLift: 0px
    headingTransform: none
    labelTransform: none
    pageBackground: "radial-gradient(900px 480px at 50% -8%, rgba(167, 139, 250, 0.22), transparent 70%), linear-gradient(rgba(255, 255, 255, 0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.035) 1px, transparent 1px)"
    pageBackgroundSize: "auto, 56px 56px, 56px 56px"
    surfaceBlur: 0px
    mediaBackground: "linear-gradient(135deg, rgba(167, 139, 250, 0.35), rgba(19, 19, 22, 1) 70%)"
---

## Overview

Bento Tech is the precise, dark look of modern developer tools and AI products. Surfaces are near-black and separated by hairline borders, a faint grid sits behind everything, type is tight and compact, and the primary button is white. A single violet glow is the only color. It suits developer tools, SaaS and AI product pages, developer portfolios, and hackathon projects. The signature move is the bento grid: features laid out as tightly gapped cards of different sizes, like compartments in a lunch box.

## Colors

- **Void (`{colors.background}`)** is the page, with a faint 56px grid and a violet glow at the top center: `{{style.pageBackground}}`. **Panel (`{colors.surface}`)** is one step lighter for cards; **Sunken (`{colors.surface-alt}`)** is for alternating bands and inputs.
- **White (`{colors.on-surface}`, `{colors.primary}`)** is used for text and for the primary button. The main action is a white button with Void-colored text, not a colored one.
- **Zinc (`{colors.on-surface-muted}`)** is for supporting text.
- **Violet (`{colors.secondary}`)** is the single accent for badges, small highlights, gradient glows, and focus rings. Never use it as a solid button fill.
- **Hairline (`{colors.outline}`)** draws every border.
- **Inverse (`{colors.inverse-surface}`)** flips one band to white with Void text.

## Typography

Geist for Latin and digits, Pretendard for Hangul. Headlines are weight 600 (not bold) with very tight tracking: `-0.04em` at display size. Body text is small (15px) and weight 400; this system is compact. Use tabular numerals for statistics.

Load the fonts from:

{{fontLinks}}

For Hangul headlines, relax the tracking to `-0.02em`.

{{partial:korean-typography}}

## Layout

The container is `{spacing.container}`. Sections use `{spacing.section}` vertical padding, but spacing inside components is tight: cards sit only `{spacing.lg}` apart so grids read as one object. Center the hero. Present features as a bento grid on three columns with cards spanning one or two columns. Keep card content minimal: a small visual, a short heading, and one sentence.

{{partial:responsive}}

## Elevation & Depth

Depth is subtle and comes from light, not shadow. Cards use a `{{style.borderWidth}}` Hairline border and `box-shadow: {{style.shadowCard}}`, a faint highlight along the top inner edge, as if lit from above. Glows are radial gradients of Violet at low opacity placed behind key content. There are no drop shadows.

## Shapes

Moderately rounded and consistent: `{rounded.md}` for buttons and inputs, `{rounded.lg}` for cards and media, and `{rounded.full}` for badges. Media placeholders fade from Violet into Panel: `{{style.mediaBackground}}`.

## Motion & Micro-interaction

Quick and precise: `{motion.state-change.duration}` with `{motion.state-change.timingFunction}`. On hover a card's border brightens to white at 20% and the button dims. Content may fade in on scroll, once. Honor `prefers-reduced-motion`.

## Voice & Content Strategy

- **Tone of voice:** Confident, technical, and brief. Speak to people who build things.
- **Korean register:** Concise 합니다체 or noun-ending lines. Keep English technical terms in English (API, CLI, SDK).
- **Button and action labels:** Short, such as "시작하기", "문서 보기", or "GitHub에서 보기".
- **Numbers:** Show metrics such as latency, counts, and version numbers only when the site owner has supplied them.

## Components

- **Buttons:** The primary button is white with Void-colored text, compact at `{components.button-primary.height}` tall with `{rounded.md}` corners. On hover it dims to `{components.button-primary-hover.backgroundColor}`. The secondary button is Panel-colored with a Hairline border and white text.
- **Cards:** Panel background, Hairline border, top inner highlight, `{rounded.lg}` corners, and `{components.card.padding}` padding.
- **Inputs:** Sunken background with a Hairline border; on focus the border turns Violet.
- **Badges:** Small pills with a Hairline border and Violet text, often with a leading dot.
- **Navigation:** A floating bar or a plain bar with a Hairline bottom border, containing compact links and one white button.
- **Signature component:** The bento grid, plus a code or terminal snippet card in a monospaced font.

## Do's and Don'ts

- Do keep the primary button white and the accent Violet rare.
- Do use hairline borders and tight gaps so grids read as one object.
- Don't use drop shadows, bright multi-color gradients, or large solid areas of Violet.
- Don't use weights above 600 or loose letter-spacing on headlines.
- Don't make cards tall and wordy; one idea per card.
{{partial:accessibility}}
