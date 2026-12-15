// 테마 토큰을 미리보기용 CSS 변수로 바꾼다.
import type { Theme } from './schema';

const REF = /^\{([a-zA-Z0-9_.-]+)\}$/;
const kebab = (s: string) => s.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase());

/** "{colors.primary}" 같은 참조를 실제 값으로 푼다. 참조가 아니면 그대로 돌려준다. */
export function resolveRef(theme: Theme, value: unknown, seen: string[] = []): unknown {
  if (typeof value !== 'string') return value;
  const m = value.match(REF);
  if (!m) return value;
  const path = m[1];
  if (seen.includes(path)) throw new Error(`토큰 참조가 순환합니다: ${[...seen, path].join(' → ')}`);
  const target = path.split('.').reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], theme);
  if (target === undefined) throw new Error(`없는 토큰을 참조했습니다: ${value}`);
  return resolveRef(theme, target, [...seen, path]);
}

export function themeToCssVars(theme: Theme): Record<string, string> {
  const vars: Record<string, string> = {};

  for (const [k, v] of Object.entries(theme.colors)) vars[`--color-${k}`] = String(resolveRef(theme, v));

  for (const [k, t] of Object.entries(theme.typography)) {
    vars[`--type-${k}-family`] = t.fontFamily;
    vars[`--type-${k}-size`] = t.fontSize;
    vars[`--type-${k}-weight`] = String(t.fontWeight);
    vars[`--type-${k}-lh`] = String(t.lineHeight);
    vars[`--type-${k}-ls`] = t.letterSpacing;
  }

  for (const [k, v] of Object.entries(theme.rounded)) vars[`--radius-${k}`] = v;
  for (const [k, v] of Object.entries(theme.spacing)) vars[`--space-${k}`] = v;

  for (const [k, m] of Object.entries(theme.motion)) {
    vars[`--motion-${k}-duration`] = m.duration;
    vars[`--motion-${k}-timing`] = m.timingFunction;
  }

  for (const [name, props] of Object.entries(theme.components)) {
    for (const [prop, raw] of Object.entries(props)) {
      const value = resolveRef(theme, raw);
      // typography 참조처럼 묶음 값으로 풀리는 것은 변수로 만들지 않는다.
      if (typeof value === 'string' || typeof value === 'number') vars[`--${name}-${kebab(prop)}`] = String(value);
    }
  }

  for (const [k, v] of Object.entries(theme.site.style)) vars[`--style-${kebab(k)}`] = v;

  return vars;
}

/** 테마 카드에 보여 줄 대표 색 다섯 개. */
export function themePalette(theme: Theme): string[] {
  const c = theme.colors;
  return [c.background, c['surface-alt'], c['on-surface'], c.primary, c.secondary].map((v) => String(resolveRef(theme, v)));
}
