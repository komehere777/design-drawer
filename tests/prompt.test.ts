import { describe, expect, it } from 'vitest';
import { buildPageSpec, buildPrompt, buildSectionPrompt, buildThemePrompt } from '../src/lib/prompt';
import { decodeSelection, encodeSelection, sectionsHtml, toPromptSections } from '../src/lib/selection';
import type { SiteData } from '../src/lib/types';
import { DEFAULT_SECTIONS, THUMB_SECTIONS } from '../src/site.config';
import { loadSections } from './helpers';

const sectionTypes = loadSections()
  .sort((a, b) => a.type.order - b.type.order)
  .map(({ id, type }) => ({ id, name: type.name, nameKo: type.nameKo, descKo: type.descKo, variants: type.variants }));

const theme = (id: string) => ({ id, name: id, description: '', nameKo: id, summaryKo: '', bestFor: '', tags: [], mode: 'light' as const, fontLinks: [], vars: {}, palette: [], designMd: `---\nname: ${id}\n---\n\n## Overview\n` });
const data: SiteData = { themes: [theme('a'), theme('b')], sectionTypes, samples: [], kitHtml: '', defaults: { theme: 'a', sections: DEFAULT_SECTIONS, sample: 'moa' } };

describe('섹션 파일', () => {
  it('12종이고 종류마다 변형이 3개씩 있다', () => {
    expect(sectionTypes).toHaveLength(12);
    for (const t of sectionTypes) expect(t.variants, t.id).toHaveLength(3);
  });

  it('변형 id가 종류 안에서 겹치지 않는다', () => {
    for (const t of sectionTypes) expect(new Set(t.variants.map((v) => v.id)).size, t.id).toBe(t.variants.length);
  });

  it('미리보기 HTML에 직접 쓴 색이나 인라인 스타일이 없다', () => {
    for (const t of sectionTypes) {
      for (const v of t.variants) {
        expect(v.html, `${t.id}.${v.id}`).not.toMatch(/style=|#[0-9a-fA-F]{3,6}\b|rgb\(/);
      }
    }
  });

  it('기본 구성과 썸네일 구성이 실제로 있는 섹션만 가리킨다', () => {
    const known = new Set(sectionTypes.flatMap((t) => t.variants.map((v) => `${t.id}.${v.id}`)));
    for (const key of [...DEFAULT_SECTIONS, ...THUMB_SECTIONS]) expect(known.has(key), key).toBe(true);
  });
});

describe('선택 상태', () => {
  it('URL로 바꿨다가 되돌려도 같다', () => {
    const sel = { theme: 'b', sections: ['hero.statement', 'nav.pill', 'footer.big'] };
    expect(decodeSelection('#' + encodeSelection(sel), data)).toEqual(sel);
    expect(decodeSelection('?' + encodeSelection(sel), data)).toEqual(sel);
  });

  it('모르는 테마와 섹션은 버리고 기본값을 쓴다', () => {
    expect(decodeSelection('', data)).toEqual({ theme: 'a', sections: DEFAULT_SECTIONS });
    expect(decodeSelection('t=nope&s=hero.split,hero.nope,zzz', data)).toEqual({ theme: 'a', sections: ['hero.split'] });
  });

  it('섹션을 전부 끈 상태도 보존한다', () => {
    expect(decodeSelection('t=b&s=', data)).toEqual({ theme: 'b', sections: [] });
  });

  it('선택한 순서대로 HTML을 이어 붙인다', () => {
    const html = sectionsHtml(data, ['footer.minimal', 'nav.simple']);
    expect(html.indexOf('footer-minimal')).toBeGreaterThan(-1);
    expect(html.indexOf('footer-minimal')).toBeLessThan(html.indexOf('nav-simple'));
  });
});

describe('프롬프트', () => {
  const sections = toPromptSections(data, ['nav.pill', 'hero.statement', 'footer.big']);

  it('페이지 구성은 선택한 순서대로 번호가 붙는다', () => {
    const spec = buildPageSpec(sections);
    const lines = spec.split('\n');
    expect(lines).toHaveLength(3);
    expect(lines[0]).toMatch(/^1\. \*\*Navigation: Floating pill\.\*\*/);
    expect(lines[1]).toMatch(/^2\. \*\*Hero: Typographic statement\.\*\*/);
    expect(lines[2]).toMatch(/^3\. \*\*Footer: Oversized wordmark\.\*\*/);
  });

  it('최종 프롬프트에 사이트 설명, 스택, 구성, DESIGN.md가 모두 들어간다', () => {
    const p = buildPrompt({ themeName: 'Terminal', designMd: data.themes[0].designMd, sections, stack: 'tailwind', brief: '코딩 동아리 신입 모집 페이지' });
    expect(p).toContain('코딩 동아리 신입 모집 페이지');
    expect(p).toContain('Tailwind CSS v4');
    expect(p).toContain('**Hero: Typographic statement.**');
    expect(p).toContain('"Terminal"');
    expect(p).toContain('````markdown\n---\nname: a\n---');
    expect(p.indexOf('## Page structure')).toBeLessThan(p.indexOf('## DESIGN.md'));
  });

  it('사이트 설명이 비어 있으면 채워 넣을 자리를 남긴다', () => {
    const p = buildPrompt({ themeName: 'x', designMd: 'x', sections: [], stack: 'html', brief: '   ' });
    expect(p).toContain('(Describe the site here');
    expect(p).toContain('No sections selected');
  });

  it('테마 프롬프트와 섹션 프롬프트를 만든다', () => {
    expect(buildThemePrompt('Terminal', 'BODY')).toContain('````markdown\nBODY\n````');
    const s = buildSectionPrompt(sections[1]);
    expect(s).toContain('**Hero: Typographic statement.**');
    expect(s).toContain('DESIGN.md');
  });
});
