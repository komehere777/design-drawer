import { defineConfig } from 'astro/config';

// 하위 경로에 배포한다면(예: GitHub Pages의 /repo-name/) base를 그 경로로 바꾼다.
export default defineConfig({
  base: process.env.SITE_BASE || '/',
  site: process.env.SITE_URL || undefined,
  trailingSlash: 'ignore',
  // 개발 도구 막대가 미리보기 iframe 안에도 떠서 화면을 가리므로 끈다.
  devToolbar: { enabled: false },
});
