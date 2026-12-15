// 테마 파일(프런트매터 + 본문)을 스펙에 맞는 DESIGN.md 한 개로 내보낸다. 빌드 때만 쓴다.
import { stringify } from 'yaml';
import type { Theme } from './schema';
import { PARTIALS } from './partials';

const SPEC_KEYS = ['version', 'name', 'description', 'colors', 'typography', 'rounded', 'spacing', 'motion', 'components'] as const;

/** 본문의 {{style.x}}, {{fontLinks}}, {{partial:x}} 자리표시자를 채운다. */
export function renderBody(theme: Theme, body: string): string {
  const out = body.replace(/\{\{\s*([a-zA-Z0-9_.:-]+)\s*\}\}/g, (_, key: string) => {
    if (key === 'fontLinks') return theme.site.fontLinks.map((u) => `- \`${u}\``).join('\n');
    if (key.startsWith('style.')) {
      const v = (theme.site.style as Record<string, string>)[key.slice(6)];
      if (v === undefined) throw new Error(`${theme.name}: 없는 style 값입니다: ${key}`);
      return v;
    }
    if (key.startsWith('partial:')) {
      const v = PARTIALS[key.slice(8)];
      if (v === undefined) throw new Error(`${theme.name}: 없는 partial입니다: ${key}`);
      return v;
    }
    throw new Error(`${theme.name}: 알 수 없는 자리표시자입니다: {{${key}}}`);
  });
  return out.trim() + '\n';
}

export function buildDesignMd(theme: Theme, body: string): string {
  const front: Record<string, unknown> = {};
  for (const k of SPEC_KEYS) front[k] = theme[k];
  const yaml = stringify(front, { lineWidth: 0 });
  return `---\n${yaml}---\n\n${renderBody(theme, body)}`;
}
