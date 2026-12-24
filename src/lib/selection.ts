// "테마 1개 + 섹션 목록" 선택 상태를 URL에 싣고 푸는 함수. 브라우저와 빌드 양쪽에서 쓴다.
import type { PromptSection } from './prompt';
import { applySample } from './sample';
import type { SiteData, VariantData, SectionTypeData } from './types';

export interface Selection {
  theme: string;
  sections: string[]; // "hero.split" 형식, 위에서 아래 순서
  industry?: string; // 빌더에서 고른 업종 id. 고르지 않았으면 없다
}

/** 빌더가 방금 건드린 섹션. 미리보기가 그 섹션으로 이동해서 무엇이 바뀌었는지 보여 준다. */
export interface PreviewFocus {
  type: string; // 섹션 종류 id (예: "faq")
  action: 'add' | 'remove' | 'change' | 'move';
}

export function encodeSelection(sel: Selection): string {
  return `t=${encodeURIComponent(sel.theme)}&s=${sel.sections.map(encodeURIComponent).join(',')}${sel.industry ? `&i=${encodeURIComponent(sel.industry)}` : ''}`;
}

/** 모르는 테마나 섹션은 버리고, 비어 있으면 기본값으로 채운다. */
export function decodeSelection(query: string, data: SiteData): Selection {
  const p = new URLSearchParams(query.replace(/^[#?]/, ''));
  const theme = data.themes.some((t) => t.id === p.get('t')) ? (p.get('t') as string) : data.defaults.theme;
  const raw = p.get('s');
  const sections = raw === null ? data.defaults.sections : raw.split(',').filter((k) => findVariant(data, k));
  const industry = data.industries.find((i) => i.id === p.get('i'))?.id;
  return { theme, sections, ...(industry && { industry }) };
}

export function findVariant(data: SiteData, key: string): { type: SectionTypeData; variant: VariantData } | undefined {
  const [typeId, variantId] = key.split('.');
  const type = data.sectionTypes.find((t) => t.id === typeId);
  const variant = type?.variants.find((v) => v.id === variantId);
  return type && variant ? { type, variant } : undefined;
}

export function toPromptSections(data: SiteData, keys: string[]): PromptSection[] {
  return keys.flatMap((k) => {
    const f = findVariant(data, k);
    return f ? [{ typeName: f.type.name, variantName: f.variant.name, spec: f.variant.spec }] : [];
  });
}

/** 섹션 HTML을 이어 붙인다. sampleId를 주면 예시 문구를 그 주제로 바꾼다. */
export function sectionsHtml(data: SiteData, keys: string[], sampleId?: string): string {
  const strings = data.samples.find((s) => s.id === sampleId)?.strings ?? {};
  return keys.map((k) => applySample(findVariant(data, k)?.variant.html ?? '', strings, k)).join('\n');
}
