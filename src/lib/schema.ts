// 토큰 계약: 모든 테마가 반드시 정의해야 하는 값들.
// 섹션 CSS(src/styles/sections.css)는 여기 있는 토큰만 사용하므로,
// 이 계약을 지키는 테마는 어떤 섹션과도 조합된다.
import { z } from 'astro/zod';

export const COLOR_KEYS = [
  'background',
  'surface',
  'surface-alt',
  'on-surface',
  'on-surface-muted',
  'outline',
  'primary',
  'on-primary',
  'secondary',
  'on-secondary',
  'inverse-surface',
  'on-inverse-surface',
] as const;

export const TYPE_KEYS = [
  'headline-display',
  'headline-lg',
  'headline-md',
  'body-lg',
  'body-md',
  'body-sm',
  'label-md',
] as const;

export const ROUNDED_KEYS = ['sm', 'md', 'lg', 'full'] as const;
export const SPACING_KEYS = ['xs', 'sm', 'md', 'lg', 'xl', 'section', 'gutter', 'container'] as const;

const dimension = z.string().regex(/^-?\d*\.?\d+(px|em|rem)$/, '단위는 px, em, rem 중 하나여야 합니다');
const duration = z.string().regex(/^\d+ms$/, '단위는 ms여야 합니다');
const color = z.string().min(3);
const tokenRef = z.string().regex(/^\{[a-zA-Z0-9_.-]+\}$/);

const typography = z.strictObject({
  fontFamily: z.string(),
  fontSize: dimension,
  fontWeight: z.number().int().min(100).max(900),
  lineHeight: z.union([z.number(), dimension]),
  letterSpacing: dimension,
});

const requiredMap = <K extends string, T extends z.ZodType>(keys: readonly K[], value: T) =>
  z.strictObject(Object.fromEntries(keys.map((k) => [k, value])) as Record<K, T>);

const componentProps = z.record(z.string(), z.string());
const component = <K extends string>(keys: readonly K[]) =>
  z.object(Object.fromEntries(keys.map((k) => [k, z.string()])) as Record<K, z.ZodString>).catchall(z.string());

// DESIGN.md 스펙에 없는 표현 값. 내보낼 때는 프런트매터에서 빠지고,
// 본문의 {{style.*}} 자리표시자를 통해 글로 들어간다.
const style = z.strictObject({
  borderWidth: dimension,
  borderStyle: z.enum(['solid', 'dashed', 'dotted', 'double']),
  buttonBorderColor: color,
  shadowCard: z.string(),
  shadowButton: z.string(),
  hoverLift: dimension,
  headingTransform: z.enum(['none', 'uppercase']),
  labelTransform: z.enum(['none', 'uppercase']),
  pageBackground: z.string(),
  pageBackgroundSize: z.string().default('auto'),
  surfaceBlur: dimension,
  mediaBackground: z.string(),
});

const site = z.strictObject({
  nameKo: z.string(),
  summaryKo: z.string(),
  bestFor: z.string(),
  tags: z.array(z.string()).min(1),
  mode: z.enum(['light', 'dark']),
  order: z.number(),
  fontLinks: z.array(z.url()).min(1),
  style,
});

export const themeSchema = z.strictObject({
  version: z.literal('alpha').default('alpha'),
  name: z.string(),
  description: z.string(),
  colors: requiredMap(COLOR_KEYS, color),
  typography: requiredMap(TYPE_KEYS, typography),
  rounded: requiredMap(ROUNDED_KEYS, dimension),
  spacing: requiredMap(SPACING_KEYS, dimension),
  motion: z.object({
    'state-change': z.strictObject({ duration, delay: duration, timingFunction: z.string() }),
  }),
  components: z
    .object({
      'button-primary': component(['backgroundColor', 'textColor', 'rounded', 'padding', 'height']),
      'button-primary-hover': component(['backgroundColor']),
      'button-secondary': component(['backgroundColor', 'textColor', 'rounded']),
      card: component(['backgroundColor', 'textColor', 'rounded', 'padding']),
      input: component(['backgroundColor', 'textColor', 'rounded', 'padding', 'height']),
      badge: component(['backgroundColor', 'textColor', 'rounded', 'padding']),
    })
    .catchall(componentProps),
  site,
});

export type Theme = z.infer<typeof themeSchema>;
export type ThemeStyle = Theme['site']['style'];

const variant = z.strictObject({
  id: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string(),
  nameKo: z.string(),
  descKo: z.string(),
  spec: z.string().min(40),
  html: z.string().min(20),
});

export const sectionTypeSchema = z.strictObject({
  order: z.number(),
  name: z.string(),
  nameKo: z.string(),
  descKo: z.string(),
  variants: z.array(variant).min(1),
});

export type SectionType = z.infer<typeof sectionTypeSchema>;

// 미리보기 예시 문구의 주제. strings는 "섹션에 들어 있는 원래 문구 → 이 주제의 문구" 표다.
export const sampleSchema = z.strictObject({
  order: z.number(),
  nameKo: z.string(),
  descKo: z.string(),
  briefKo: z.string(),
  // 히어로 그림: app은 앱 화면 모형, media는 사진 자리 표시. 서비스·앱이 아니면 media가 어울린다.
  visual: z.enum(['app', 'media']).default('media'),
  strings: z.record(z.string(), z.string().min(1)),
});

export type Sample = z.infer<typeof sampleSchema>;
export { tokenRef };
