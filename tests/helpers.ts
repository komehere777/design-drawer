// 테스트용: 콘텐츠 파일을 Astro 없이 직접 읽고, 색 대비를 계산한다.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { sampleSchema, sectionTypeSchema, themeSchema, type Sample, type SectionType, type Theme } from '../src/lib/schema';

const ROOT = join(import.meta.dirname, '..', 'src', 'content');

export function loadThemes(): Array<{ id: string; theme: Theme; body: string }> {
  const dir = join(ROOT, 'themes');
  return readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const raw = readFileSync(join(dir, f), 'utf8');
      const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
      if (!m) throw new Error(`${f}: 프런트매터가 없습니다`);
      return { id: f.replace(/\.md$/, ''), theme: themeSchema.parse(parse(m[1])), body: m[2] };
    });
}

export function loadSections(): Array<{ id: string; type: SectionType }> {
  const dir = join(ROOT, 'sections');
  return readdirSync(dir)
    .filter((f) => f.endsWith('.yaml'))
    .map((f) => ({ id: f.replace(/\.yaml$/, ''), type: sectionTypeSchema.parse(parse(readFileSync(join(dir, f), 'utf8'))) }));
}

export function loadSamples(): Array<{ id: string; sample: Sample }> {
  const dir = join(ROOT, 'samples');
  return readdirSync(dir)
    .filter((f) => f.endsWith('.yaml'))
    .map((f) => ({ id: f.replace(/\.yaml$/, ''), sample: sampleSchema.parse(parse(readFileSync(join(dir, f), 'utf8'))) }));
}

type Rgba = [number, number, number, number];

export function parseColor(input: string): Rgba {
  const s = input.trim();
  const hex = s.match(/^#([0-9a-f]{3,8})$/i)?.[1];
  if (hex) {
    const h = hex.length <= 4 ? [...hex].map((c) => c + c).join('') : hex;
    const n = (i: number) => parseInt(h.slice(i, i + 2), 16);
    return [n(0), n(2), n(4), h.length === 8 ? n(6) / 255 : 1];
  }
  const fn = s.match(/^rgba?\(([^)]+)\)$/i)?.[1];
  if (fn) {
    const p = fn.split(/[\s,/]+/).filter(Boolean).map(Number);
    return [p[0], p[1], p[2], p[3] ?? 1];
  }
  throw new Error(`대비 계산이 지원하지 않는 색 형식입니다: ${input}`);
}

/** 반투명 색을 불투명한 배경 위에 올렸을 때의 실제 색. */
export function over(fg: Rgba, bg: Rgba): Rgba {
  const a = fg[3];
  return [0, 1, 2].map((i) => fg[i] * a + bg[i] * (1 - a)).concat(1) as Rgba;
}

function luminance([r, g, b]: Rgba): number {
  const f = (v: number) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

/** WCAG 대비. 두 색 모두 base(페이지 배경) 위에 합성한 뒤 계산한다. */
export function contrast(fg: string, bg: string, base: string): number {
  const baseC = parseColor(base);
  const bgC = over(parseColor(bg), baseC);
  const fgC = over(parseColor(fg), bgC);
  const [hi, lo] = [luminance(fgC), luminance(bgC)].sort((a, b) => b - a);
  return (hi + 0.05) / (lo + 0.05);
}
