---
version: alpha
name: Warm Editorial
description: A magazine-like system on warm paper tones with serif headlines, a terracotta accent, and thin rules.
colors:
  background: "#F5F1E8"
  surface: "#FBF8F1"
  surface-alt: "#ECE6D8"
  on-surface: "#1F1B16"
  on-surface-muted: "#655C51"
  outline: "#D6CCB9"
  primary: "#B5472B"
  on-primary: "#FFFFFF"
  secondary: "#2E4A3F"
  on-secondary: "#F5F1E8"
  inverse-surface: "#1F1B16"
  on-inverse-surface: "#F5F1E8"
typography:
  headline-display:
    fontFamily: Fraunces, Noto Serif KR, serif
    fontSize: 68px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Fraunces, Noto Serif KR, serif
    fontSize: 42px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Fraunces, Noto Serif KR, serif
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0em
  body-lg:
    fontFamily: Pretendard Variable, Pretendard, system-ui, sans-serif
    fontSize: 19px
    fontWeight: 400
    lineHeight: 1.8
    letterSpacing: 0em
  body-md:
    fontFamily: Pretendard Variable, Pretendard, system-ui, sans-serif
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.8
    letterSpacing: 0em
  body-sm:
    fontFamily: Pretendard Variable, Pretendard, system-ui, sans-serif
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0em
  label-md:
    fontFamily: Pretendard Variable, Pretendard, system-ui, sans-serif
    fontSize: 13px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.08em
rounded:
  sm: 2px
  md: 3px
  lg: 6px
  full: 9999px
spacing:
  xs: 4px
  sm: 12px
  md: 22px
  lg: 36px
  xl: 64px
  section: 120px
  gutter: 36px
  container: 1080px
motion:
  state-change:
    duration: 200ms
    delay: 0ms
    timingFunction: ease
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: 26px
    height: 50px
  button-primary-hover:
    backgroundColor: "#983A22"
  button-secondary:
    backgroundColor: "{colors.background}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: 32px
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 14px
    height: 50px
  input-placeholder:
    textColor: "{colors.on-surface-muted}"
  badge:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.secondary}"
    rounded: "{rounded.sm}"
    padding: 10px
  section-alt:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.on-surface}"
site:
  nameKo: 웜 에디토리얼
  summaryKo: 따뜻한 종이색 바탕에 명조 제목을 얹은 잡지 같은 스타일입니다.
  bestFor: 블로그, 매거진, 브랜드 이야기, 독서·글쓰기 모임
  tags: [차분한, 따뜻한, 감성적인]
  mode: light
  order: 2
  fontLinks:
    - https://fonts.googleapis.com/css2?family=Fraunces:wght@400;600&family=Noto+Serif+KR:wght@400;600;700&display=swap
    - https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css
  style:
    borderWidth: 1px
    borderStyle: solid
    buttonBorderColor: transparent
    shadowCard: none
    shadowButton: none
    hoverLift: 0px
    headingTransform: none
    labelTransform: uppercase
    pageBackground: none
    surfaceBlur: 0px
    mediaBackground: "linear-gradient(160deg, #E3D9C4, #CFC0A3)"
---

## Overview

Warm Editorial reads like a well-made print magazine. Pages sit on warm, uncoated-paper tones, headlines are set in a serif with real contrast, and a single terracotta accent marks what matters. It suits blogs, magazines, brand stories, and communities built around reading and writing. The signature move is the pairing of serif headlines with a clean sans-serif body, separated by thin rules and generous margins.

## Colors

- **Paper (`{colors.background}`)** is the page. **Card Stock (`{colors.surface}`)** is slightly lighter for cards, and **Kraft (`{colors.surface-alt}`)** is slightly darker for alternating bands. Never use pure white.
- **Ink (`{colors.on-surface}`)** is a warm near-black for headlines and body. **Pencil (`{colors.on-surface-muted}`)** is for captions, bylines, and supporting text.
- **Terracotta (`{colors.primary}`)** is the accent for the primary button, key links, and small markers. Its text color is white.
- **Forest (`{colors.secondary}`)** is a deep green for badges and occasional secondary emphasis.
- **Rule (`{colors.outline}`)** draws thin dividers and card borders.
- **Inverse (`{colors.inverse-surface}`)** flips a band to Ink with Paper-colored text.

## Typography

Headlines use a serif pairing: Fraunces for Latin and Noto Serif KR for Hangul, at weight 600. Body text uses Pretendard at weight 400 with a relaxed 1.8 line-height for comfortable long reading. Labels are small, uppercase (Latin only), and tracked at `0.08em`, in the manner of a magazine section header.

Load the fonts from:

{{fontLinks}}

{{partial:korean-typography}}

## Layout

The container is `{spacing.container}`, a little narrow, so text columns stay readable. Sections use `{spacing.section}` of vertical padding. Favor asymmetric two-column layouts with a narrow column for a headline or label and a wide column for text, like a magazine spread. Keep body paragraphs under 640px wide. Use thin horizontal rules between items instead of boxing everything into cards.

{{partial:responsive}}

## Elevation & Depth

The system is flat and paper-like: `box-shadow: {{style.shadowCard}}`. Layers are distinguished by the three paper tones and by `{{style.borderWidth}}` `{{style.borderStyle}}` rules in `{colors.outline}`. Do not add drop shadows or blur.

## Shapes

Corners are nearly square: `{rounded.md}` for buttons and inputs, `{rounded.lg}` for cards and images. Only avatars are round. Media placeholders use a warm paper gradient: `{{style.mediaBackground}}`. Images should feel like printed photographs with tight corners and no heavy frames.

## Motion & Micro-interaction

Motion is slow and soft: `{motion.state-change.duration}` with `{motion.state-change.timingFunction}`, color changes only. Links may gain an underline on hover. Nothing slides, bounces, or scales. Honor `prefers-reduced-motion`.

## Voice & Content Strategy

- **Tone of voice:** Warm, thoughtful, and unhurried. Write in full sentences, as an editor would.
- **Korean register:** Gentle 합니다체 or 해요체, consistent within a page. Headlines may be complete sentences.
- **Button and action labels:** Inviting verb phrases, such as "이야기 읽기" or "소식 받아 보기".
- **Dates and bylines:** Show them. Use the format "2026년 3월 2일" and credit authors by name.

## Components

- **Buttons:** The primary button is solid Terracotta with white uppercase-tracked label text, `{components.button-primary.height}` tall with nearly square corners. On hover it darkens to `{components.button-primary-hover.backgroundColor}`. The secondary button is Paper-colored with a Rule border and Ink text.
- **Cards:** Card Stock surface with a thin Rule border, `{components.card.padding}` padding, no shadow.
- **Inputs:** Card Stock surface, thin Rule border, `{components.input.height}` tall.
- **Badges:** Small rectangular tags with Kraft background and Forest text.
- **Navigation:** A masthead-style header. A centered logo with a ruled link row beneath it works especially well.
- **Signature component:** A pull quote set in the serif at headline size with a large Terracotta opening quotation mark.

## Do's and Don'ts

- Do set every headline in the serif and every paragraph in the sans-serif.
- Do use thin rules and whitespace to organize content, as a print layout would.
- Don't use pure white or pure black anywhere.
- Don't use Terracotta for large backgrounds; keep it to buttons, links, and small marks.
- Don't use pill-shaped buttons or heavy rounded corners.
{{partial:accessibility}}
