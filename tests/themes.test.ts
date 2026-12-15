import { describe, expect, it } from 'vitest';
import { buildDesignMd } from '../src/lib/design-md';
import { resolveRef, themeToCssVars } from '../src/lib/tokens';
import { contrast, loadThemes } from './helpers';

const themes = loadThemes();

describe('테마 파일', () => {
  it('12개가 있고 표시 순서가 겹치지 않는다', () => {
    expect(themes).toHaveLength(12);
    expect(new Set(themes.map((t) => t.theme.site.order)).size).toBe(themes.length);
    expect(new Set(themes.map((t) => t.theme.name)).size).toBe(themes.length);
  });

  describe.each(themes)('$id', ({ theme, body }) => {
    const c = (v: string) => String(resolveRef(theme, v));
    const base = c(theme.colors.background);

    it('글자와 배경의 대비가 WCAG AA(4.5:1) 이상이다', () => {
      const col = theme.colors;
      const comp = theme.components;
      const pairs: Array<[string, string, string]> = [
        ['on-surface / background', col['on-surface'], col.background],
        ['on-surface / surface', col['on-surface'], col.surface],
        ['on-surface / surface-alt', col['on-surface'], col['surface-alt']],
        ['on-surface-muted / background', col['on-surface-muted'], col.background],
        ['on-surface-muted / surface', col['on-surface-muted'], col.surface],
        ['on-surface-muted / surface-alt', col['on-surface-muted'], col['surface-alt']],
        ['on-primary / primary', col['on-primary'], col.primary],
        ['on-secondary / secondary', col['on-secondary'], col.secondary],
        ['on-inverse-surface / inverse-surface', col['on-inverse-surface'], col['inverse-surface']],
        ['button-primary', comp['button-primary'].textColor, comp['button-primary'].backgroundColor],
        ['button-primary-hover', comp['button-primary'].textColor, comp['button-primary-hover'].backgroundColor],
        ['button-secondary', comp['button-secondary'].textColor, comp['button-secondary'].backgroundColor],
        ['card', comp.card.textColor, comp.card.backgroundColor],
        ['input', comp.input.textColor, comp.input.backgroundColor],
        ['badge', comp.badge.textColor, comp.badge.backgroundColor],
      ];
      const failures = pairs
        .map(([name, fg, bg]) => ({ name, ratio: contrast(c(fg), c(bg), base) }))
        .filter((p) => p.ratio < 4.5)
        .map((p) => `${p.name}: ${p.ratio.toFixed(2)}`);
      expect(failures).toEqual([]);
    });

    it('모든 토큰 참조가 풀리고 CSS 변수로 바뀐다', () => {
      const vars = themeToCssVars(theme);
      expect(Object.values(vars).filter((v) => v.includes('{'))).toEqual([]);
      for (const name of ['--color-primary', '--type-headline-display-size', '--radius-lg', '--space-section', '--button-primary-background-color', '--card-padding', '--style-shadow-card', '--motion-state-change-duration']) {
        expect(vars, name).toHaveProperty(name);
      }
    });

    it('내보낸 DESIGN.md가 스펙 형식을 지킨다', () => {
      const md = buildDesignMd(theme, body);
      const front = md.slice(0, md.indexOf('\n---\n', 4));
      expect(md.startsWith('---\nversion: alpha\n')).toBe(true);
      expect(front).not.toMatch(/^site:/m);
      expect(front).not.toContain('nameKo');
      expect(md).not.toContain('{{');

      // 스펙이 정한 섹션 순서
      const order = ['Overview', 'Colors', 'Typography', 'Layout', 'Elevation & Depth', 'Shapes', 'Motion & Micro-interaction', 'Voice & Content Strategy', 'Components', "Do's and Don'ts"];
      const headings = [...md.matchAll(/^## (.+)$/gm)].map((m) => m[1]);
      expect(headings).toEqual(order);

      // 글꼴 주소와 스펙 밖 표현 값(그림자 등)이 본문에 들어가 있어야 한다
      for (const link of theme.site.fontLinks) expect(md).toContain(link);
      expect(md).toContain(theme.site.style.shadowCard);
      expect(md).toContain('word-break: keep-all');
    });
  });
});
