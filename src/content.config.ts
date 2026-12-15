import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { sampleSchema, sectionTypeSchema, themeSchema } from './lib/schema';

// 테마: 파일 하나가 DESIGN.md 하나. 프런트매터가 토큰, 본문이 영어 설명.
const themes = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/themes' }),
  schema: themeSchema,
});

// 섹션: 종류(히어로, 가격표 …)마다 파일 하나, 그 안에 변형 여러 개.
const sections = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/sections' }),
  schema: sectionTypeSchema,
});

// 예시 문구 주제: 파일 하나가 주제 하나(카페, 포트폴리오 …).
const samples = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/samples' }),
  schema: sampleSchema,
});

export const collections = { themes, sections, samples };
