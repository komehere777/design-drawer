// 모든 테마의 DESIGN.md에 공통으로 들어가는 영어 문단. 테마 본문에서 {{partial:이름}}으로 넣는다.
export const PARTIALS: Record<string, string> = {
  'korean-typography': `**Korean text rules.** The interface copy is Korean, so Hangul rendering takes priority over Latin fine-tuning:

- Set \`word-break: keep-all\` and \`overflow-wrap: break-word\` on all text so lines break between words, never inside a Korean word.
- Keep body line-height at 1.6 or higher. Hangul glyphs fill the full em box and feel cramped at Latin defaults.
- Never apply italics or synthetic bold to Hangul. Use weight and size for emphasis.
- \`text-transform\` only affects Latin. Wide letter-spacing in the label tokens is tuned for Latin labels; on Hangul labels and buttons cap it at 0.05em. On Hangul body text, keep letter-spacing between -0.02em and 0.
- Use \`text-wrap: balance\` on headlines and keep body paragraphs under about 36 Korean characters per line (roughly 640px).`,

  responsive: `**Responsive behavior.** Build mobile-first with layout breakpoints at 560px and 900px, plus one at 720px that applies to the navigation only.

- Below 900px, multi-column grids drop to two columns and split layouts stack with text first, media second.
- Below 560px, everything is a single column, section padding shrinks to about 55% of \`spacing.section\`, display headlines scale to about 56% of their desktop size, and second-level headlines to about 72%. Between 560px and 900px use about 72% and 82%.
- Navigation links collapse into a menu button below 720px. The primary call-to-action button stays visible.
- Touch targets are at least 44px tall. Never rely on hover to reveal essential content.`,

  accessibility: `- Do keep text contrast at WCAG AA: 4.5:1 for body text and 3:1 for large headlines. Decorative card borders and dividers are exempt.
- Do give every interactive element a visible \`:focus-visible\` ring: a 2px solid outline with a 2px offset, in the text color of the surface it sits on (\`{colors.on-surface}\` on the page, the inverse or on-primary text color on those bands).
- Do use semantic HTML (\`header\`, \`nav\`, \`main\`, \`section\`, \`footer\`, one \`h1\` per page) and label every form field.
- Don't introduce colors, radii, shadows, or fonts that are not defined in the tokens above.`,
};
