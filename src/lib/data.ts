// 콘텐츠 컬렉션을 읽어 페이지와 /data.json이 함께 쓰는 한 덩어리 데이터로 만든다. 빌드 때만 쓴다.
import { getCollection } from 'astro:content';
import { buildDesignMd } from './design-md';
import { KIT_HTML } from './kit';
import { themePalette, themeToCssVars } from './tokens';
import type { SiteData } from './types';
import { DEFAULT_SECTIONS, DEFAULT_THEME } from '../site.config';

let cache: Promise<SiteData> | undefined;

async function load(): Promise<SiteData> {
  const themeEntries = (await getCollection('themes')).sort((a, b) => a.data.site.order - b.data.site.order);
  const sectionEntries = (await getCollection('sections')).sort((a, b) => a.data.order - b.data.order);

  const themes = themeEntries.map((e) => ({
    id: e.id,
    name: e.data.name,
    description: e.data.description,
    nameKo: e.data.site.nameKo,
    summaryKo: e.data.site.summaryKo,
    bestFor: e.data.site.bestFor,
    // 밝은/어두운 태그는 mode에서 자동으로 붙인다.
    tags: [...new Set([e.data.site.mode === 'light' ? '밝은' : '어두운', ...e.data.site.tags])],
    mode: e.data.site.mode,
    fontLinks: e.data.site.fontLinks,
    vars: themeToCssVars(e.data),
    palette: themePalette(e.data),
    designMd: buildDesignMd(e.data, e.body ?? ''),
  }));

  const sectionTypes = sectionEntries.map((e) => ({
    id: e.id,
    name: e.data.name,
    nameKo: e.data.nameKo,
    descKo: e.data.descKo,
    variants: e.data.variants.map((v) => ({ ...v, spec: v.spec.trim(), html: v.html.trim() })),
  }));

  const known = new Set(sectionTypes.flatMap((t) => t.variants.map((v) => `${t.id}.${v.id}`)));
  const missing = DEFAULT_SECTIONS.filter((k) => !known.has(k));
  if (missing.length) throw new Error(`site.config.ts의 DEFAULT_SECTIONS에 없는 섹션이 있습니다: ${missing.join(', ')}`);
  if (!themes.some((t) => t.id === DEFAULT_THEME)) throw new Error(`DEFAULT_THEME "${DEFAULT_THEME}" 테마가 없습니다`);

  return { themes, sectionTypes, kitHtml: KIT_HTML, defaults: { theme: DEFAULT_THEME, sections: DEFAULT_SECTIONS } };
}

export function loadSiteData(): Promise<SiteData> {
  return (cache ??= load());
}
