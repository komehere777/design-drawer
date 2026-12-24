// 복사용 프롬프트를 조립한다. 브라우저(빌더)와 빌드 양쪽에서 쓰므로 의존성이 없는 순수 함수만 둔다.

export const STACKS = {
  html: {
    labelKo: 'HTML + CSS',
    hintKo: '빌드 과정 없이 파일만으로 동작합니다. 처음 만드는 사이트에 권장합니다.',
    line: 'Plain HTML and CSS with no build step: one `index.html`, one `styles.css`, and vanilla JavaScript only where interaction needs it.',
    tokens: 'Declare every design token as a CSS custom property on `:root` at the top of `styles.css`, then reference only those variables.',
  },
  tailwind: {
    labelKo: 'Tailwind CSS',
    hintKo: 'Tailwind를 이미 쓰고 있거나 배우는 중일 때 고릅니다.',
    line: 'HTML with Tailwind CSS v4.',
    tokens: 'Map every design token into the Tailwind theme with `@theme` in the main CSS file, then use only the generated utilities. Do not use arbitrary color or spacing values.',
  },
  react: {
    labelKo: 'React',
    hintKo: 'Vite나 Next.js 프로젝트에 넣을 때 고릅니다.',
    line: 'React with TypeScript (Vite or Next.js, whichever the project already uses). One component per page section.',
    tokens: 'Declare every design token as a CSS custom property in a global stylesheet, then reference only those variables from component styles.',
  },
} as const;

export type StackId = keyof typeof STACKS;
export const DEFAULT_STACK: StackId = 'html';

export interface PromptSection {
  typeName: string;
  variantName: string;
  spec: string;
}

/** 업종을 골랐을 때 프롬프트에 한 줄로 들어가는 정보. */
export interface PromptIndustry {
  name: string;
  avoid: string;
}

// 빌더와 섹션 프롬프트가 함께 쓰는 규칙. 받지 않은 정보는 지어내지 않고, 받은 사진·영상은 그대로 쓴다.
const FACTS =
  'Use only facts the user has given: in this prompt, in the messages around it, or in attached files. Never invent prices, dates, statistics, ratings, reviews, people, client or partner names, awards, addresses, or contact details. Where a fact is missing, keep the layout and write a short Korean marker that names what is needed, such as `[가격 준비 중]` or `[고객 후기 준비 중]`. General wording that claims no fact should still be complete, natural Korean, not lorem ipsum.';
const MEDIA =
  'If the user attaches photos or videos or names their files, use those files with relative paths, exactly as named, with `object-fit: cover` for photos, playback controls for videos, and Korean alt text. Everywhere else, draw a placeholder with CSS or inline SVG in the design system\'s colors. Do not use stock photos or other external images.';

export interface PromptInput {
  themeName: string;
  designMd: string;
  sections: PromptSection[];
  stack: StackId;
  brief: string;
  industry?: PromptIndustry;
}

const FENCE = '````';
const clean = (s: string) => s.trim().replace(/\s*\n\s*/g, ' ');

/** 선택한 섹션을 위에서 아래 순서로 적은 페이지 구성 명세. */
export function buildPageSpec(sections: PromptSection[]): string {
  if (sections.length === 0) return '_No sections selected. Decide the page structure yourself, following the design system._';
  return sections.map((s, i) => `${i + 1}. **${s.typeName}: ${s.variantName}.** ${clean(s.spec)}`).join('\n');
}

function designMdBlock(designMd: string): string {
  return `${FENCE}markdown\n${designMd.trim()}\n${FENCE}`;
}

/** 빌더의 최종 프롬프트: 프로젝트 정보 + 페이지 구성 + 작성 규칙 + DESIGN.md. */
export function buildPrompt(input: PromptInput): string {
  const stack = STACKS[input.stack] ?? STACKS[DEFAULT_STACK];
  const brief = input.brief.trim() || '(Describe the site here: what it is, who it is for, and what a visitor should do.)';

  const industry = input.industry ? `\n- **Industry:** ${input.industry.name}. Avoid ${input.industry.avoid}.` : '';

  return `Build a website that follows the design system and page structure below.

## Project

- **What the site is:** ${brief}${industry}
- **Tech stack:** ${stack.line}
- **Copy language:** Korean, written for this site and its visitors.

## Page structure

Build one page with these sections, in this order. Do not add, remove, or reorder sections.

${buildPageSpec(input.sections)}

## Rules

1. **Facts first.** ${FACTS} This rule wins over the section descriptions and the design system, including any request there for names, numbers, or quotes.
2. The design system below ("${input.themeName}") is the source of truth for every color, font, size, radius, shadow, and spacing value. Save it as \`DESIGN.md\` in the project root if you can write files, and read it again before styling each section.
3. ${stack.tokens}
4. The section descriptions define layout and content only. All visual styling comes from the design system, so the same section must look different under a different DESIGN.md. If the two disagree about layout or breakpoints, the section description wins; if they disagree about styling, the design system wins.
5. Where a section asks for a "small" button, make it 8px shorter than the standard button height with about 30% less horizontal padding. Where it says "bold", use the heaviest weight the design system already uses for labels or headings, not a new one.
6. Make the page responsive from 360px to 1440px wide, and follow the responsive and accessibility rules in the design system.
7. ${MEDIA}
8. When you finish, list in Korean every \`준비 중\` item the user still needs to supply, then any place where you had to deviate from the design system and why.

## DESIGN.md

${designMdBlock(input.designMd)}
`;
}

/** 테마 상세 페이지용: 이미 있는 프로젝트에 테마만 입힌다. */
export function buildThemePrompt(themeName: string, designMd: string): string {
  return `Apply the "${themeName}" design system below to this project.

1. Save the content below as \`DESIGN.md\` in the project root.
2. Declare its tokens once (CSS custom properties or the project's theme config), then restyle the existing pages using only those tokens.
3. Keep the current content and page structure. Change only the visual design.
4. The interface copy is Korean. Follow the Korean text rules in the Typography section.

## DESIGN.md

${designMdBlock(designMd)}
`;
}

/** 섹션 카탈로그용: 섹션 하나만 추가하거나 바꾼다. */
export function buildSectionPrompt(section: PromptSection): string {
  return `Add this section to the page (or rebuild the existing ${section.typeName.toLowerCase()} section to match it).

**${section.typeName}: ${section.variantName}.** ${clean(section.spec)}

Rules:
- Take every color, font, size, radius, shadow, and spacing value from the project's \`DESIGN.md\`. If the project has no DESIGN.md, match the styles already used on the page.
- Write the copy in Korean, specific to this site. ${FACTS}
- Make it responsive from 360px to 1440px wide, with semantic HTML and visible focus states.
- ${MEDIA}
`;
}
