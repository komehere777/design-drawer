// 미리보기 예시 문구를 다른 주제로 바꿔 끼운다.
// 섹션 HTML에는 기본 주제(모임 관리 서비스)의 문구가 그대로 들어 있고,
// 다른 주제는 "원래 문구 → 바꿀 문구" 표(src/content/samples/*.yaml)로 둔다.
//
// 표의 키는 세 가지 모양이 있고, 좁은 것부터 찾는다.
//   "pricing.three-tier::동아리"  그 배치에서만
//   "pricing::동아리"             그 섹션 종류에서만
//   "동아리"                      어디서나

const TAG = /(<[^>]+>)/;
const TEXT_ATTR = /\b(placeholder|aria-label|alt|title)="([^"]*)"/g;
export const SCOPE_SEP = '::';

const norm = (s: string) => s.trim().replace(/\s+/g, ' ');

/** 글자가 들어 있어서 주제에 따라 꼭 바뀌어야 하는 문구인지. 숫자·기호만 있으면 그대로 둬도 된다. */
export function needsCopy(s: string): boolean {
  return /[A-Za-zㄱ-ㆎ가-힣]/.test(s);
}

/** HTML에서 화면에 보이는 문구를 나온 순서대로 뽑는다. all을 주면 숫자·기호만 있는 것도 포함한다. */
export function extractStrings(html: string, all = false): string[] {
  const keep = (s: string) => (all ? norm(s) !== '' : needsCopy(s));
  const out: string[] = [];
  for (const part of html.split(TAG)) {
    if (part.startsWith('<')) {
      for (const m of part.matchAll(TEXT_ATTR)) if (keep(m[2])) out.push(norm(m[2]));
    } else if (keep(part)) {
      out.push(norm(part));
    }
  }
  return out;
}

function lookup(strings: Record<string, string>, text: string, scope?: string): string | undefined {
  const key = norm(text);
  if (scope) {
    const exact = strings[scope + SCOPE_SEP + key];
    if (exact !== undefined) return exact;
    const byType = strings[scope.split('.')[0] + SCOPE_SEP + key];
    if (byType !== undefined) return byType;
  }
  return strings[key];
}

/**
 * 표에 있는 문구만 바꾸고 태그와 공백은 그대로 둔다. 표가 비어 있으면 원문이 그대로 나온다.
 * scope는 "pricing.three-tier"처럼 이 HTML이 어느 섹션의 어느 배치인지다.
 */
export function applySample(html: string, strings: Record<string, string>, scope?: string): string {
  if (Object.keys(strings).length === 0) return html;
  return html
    .split(TAG)
    .map((part) => {
      if (part.startsWith('<')) {
        return part.replace(TEXT_ATTR, (whole, name: string, value: string) => {
          const to = lookup(strings, value, scope);
          return to === undefined ? whole : `${name}="${to}"`;
        });
      }
      const to = lookup(strings, part, scope);
      if (to === undefined) return part;
      const lead = part.match(/^\s*/)![0];
      const trail = part.match(/\s*$/)![0];
      return lead + to + trail;
    })
    .join('');
}

/** 주제 표가 채워야 하는데 빠뜨린 문구. 어디서나 쓰는 키가 없고, 나온 곳마다의 좁은 키도 없을 때 빠진 것으로 본다. */
export function missingStrings(strings: Record<string, string>, variants: Array<{ scope: string; html: string }>): string[] {
  const missing = new Set<string>();
  for (const v of variants) for (const s of extractStrings(v.html)) if (lookup(strings, s, v.scope) === undefined) missing.add(s);
  return [...missing];
}

/** 섹션에 없는 문구를 가리키는(오래됐거나 잘못 쓴) 키. */
export function unknownKeys(strings: Record<string, string>, variants: Array<{ scope: string; html: string }>): string[] {
  const texts = new Map(variants.map((v) => [v.scope, new Set(extractStrings(v.html, true))]));
  const has = (scopes: string[], s: string) => scopes.some((sc) => texts.get(sc)?.has(s));
  const allScopes = [...texts.keys()];
  return Object.keys(strings).filter((key) => {
    const i = key.indexOf(SCOPE_SEP);
    if (i < 0) return !has(allScopes, key);
    const scope = key.slice(0, i);
    const s = key.slice(i + SCOPE_SEP.length);
    const scopes = scope.includes('.') ? [scope] : allScopes.filter((sc) => sc.split('.')[0] === scope);
    return !has(scopes, s);
  });
}
