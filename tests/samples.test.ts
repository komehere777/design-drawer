import { describe, expect, it } from 'vitest';
import { applySample, extractStrings, missingStrings, needsCopy, unknownKeys } from '../src/lib/sample';
import { DEFAULT_SAMPLE } from '../src/site.config';
import { loadSamples, loadSections } from './helpers';

const sections = loadSections();
const samples = loadSamples();
const variants = sections.flatMap(({ id, type }) => type.variants.map((v) => ({ scope: `${id}.${v.id}`, html: v.html })));
const tagsOf = (html: string) => html.match(/<[^>]+>/g)!.map((t) => t.replace(/\b(placeholder|aria-label|alt|title)="[^"]*"/g, '$1'));

describe('예시 문구 바꾸기', () => {
  const html = '<section>\n  <h2 class="t">모임 운영</h2>\n  <input placeholder="이메일 주소" aria-label="이메일">\n  <b>320</b> <span>곳</span>\n</section>';

  it('보이는 글자와 placeholder·aria-label을 순서대로 뽑는다', () => {
    expect(extractStrings(html)).toEqual(['이메일 주소', '이메일', '모임 운영', '곳'].sort((a, b) => html.indexOf(a) - html.indexOf(b)));
  });

  it('숫자와 기호만 있는 문구는 바꿀 대상이 아니다', () => {
    expect(needsCopy('320')).toBe(false);
    expect(needsCopy('98%')).toBe(false);
    expect(needsCopy('320곳')).toBe(true);
    expect(needsCopy('Pro')).toBe(true);
  });

  it('표에 있는 문구만 바꾸고 태그와 공백은 그대로 둔다', () => {
    const out = applySample(html, { '모임 운영': '오늘의 커피', '이메일 주소': '전화번호' });
    expect(out).toContain('<h2 class="t">오늘의 커피</h2>');
    expect(out).toContain('placeholder="전화번호" aria-label="이메일"');
    expect(out).toContain('<b>320</b> <span>곳</span>');
    expect(tagsOf(out)).toEqual(tagsOf(html));
  });

  it('섹션별 키가 어디서나 쓰는 키보다 먼저다', () => {
    const table = { '모임 운영': '공통', 'hero::모임 운영': '히어로', 'hero.split::모임 운영': '히어로 분할' };
    expect(applySample(html, table)).toContain('>공통<');
    expect(applySample(html, table, 'faq.grid')).toContain('>공통<');
    expect(applySample(html, table, 'hero.centered')).toContain('>히어로<');
    expect(applySample(html, table, 'hero.split')).toContain('>히어로 분할<');
  });

  it('숫자만 있는 문구도 표에 넣으면 바뀐다', () => {
    expect(applySample(html, { '320': '12' })).toContain('<b>12</b>');
  });

  it('빠진 문구와 잘못된 키를 찾아낸다', () => {
    const vs = [{ scope: 'hero.split', html }];
    expect(missingStrings({ '모임 운영': 'a', '이메일 주소': 'b', '이메일': 'c' }, vs)).toEqual(['곳']);
    expect(missingStrings({ '모임 운영': 'a', '이메일 주소': 'b', '이메일': 'c', 'hero::곳': '잔' }, vs)).toEqual([]);
    expect(unknownKeys({ '없는 문구': 'x', 'hero::320': '12', 'faq::곳': 'y', 'hero.split::곳': 'z' }, vs)).toEqual(['없는 문구', 'faq::곳']);
  });

  it('표가 비어 있으면 원문 그대로다', () => {
    expect(applySample(html, {})).toBe(html);
  });
});

describe('예시 문구 주제', () => {
  it('기본 주제가 있고 표가 비어 있다', () => {
    const base = samples.find((s) => s.id === DEFAULT_SAMPLE);
    expect(base).toBeDefined();
    expect(Object.keys(base!.sample.strings)).toEqual([]);
  });

  it('주제가 여러 개 있다', () => {
    expect(samples.length).toBeGreaterThanOrEqual(2);
  });

  describe.each(samples.filter((s) => s.id !== DEFAULT_SAMPLE))('$id', ({ sample }) => {
    const table = sample.strings;

    const source = (key: string) => key.slice(key.indexOf('::') < 0 ? 0 : key.indexOf('::') + 2);
    const rendered = variants.map((v) => applySample(v.html, table, v.scope));

    it('섹션의 모든 문구에 바꿀 문구가 있다', () => {
      expect(missingStrings(table, variants)).toEqual([]);
    });

    it('섹션에 없는 문구(오래된 키)가 남아 있지 않다', () => {
      expect(unknownKeys(table, variants)).toEqual([]);
    });

    it('바꿀 문구에 태그나 날것의 &가 없다', () => {
      expect(Object.entries(table).filter(([, v]) => /[<>"]/.test(v) || /&(?![a-z]+;)/.test(v))).toEqual([]);
    });

    it('바꿀 문구가 원문보다 지나치게 길지 않다 (원문의 1.25배 또는 +3자까지)', () => {
      expect(Object.entries(table).filter(([k, v]) => v.length > Math.max(source(k).length * 1.25, source(k).length + 3))).toEqual([]);
    });

    it('기본 주제의 상표가 남아 있지 않다', () => {
      expect(extractStrings(rendered.join('\n')).filter((s) => /모아(가|는|를|의|로|에서| )|^모아$/.test(s))).toEqual([]);
    });

    it('바꾼 뒤에도 태그 구조가 그대로다', () => {
      variants.forEach((v, i) => expect(tagsOf(rendered[i])).toEqual(tagsOf(v.html)));
    });
  });
});
