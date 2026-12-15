import type { APIRoute } from 'astro';
import { SITE } from '../site.config';

// 홈 화면에 추가할 때 쓰는 이름과 아이콘. 경로는 이 파일 기준 상대 경로라서 하위 경로 배포에서도 그대로 동작한다.
export const GET: APIRoute = () =>
  new Response(
    JSON.stringify({
      name: SITE.name,
      short_name: SITE.name,
      start_url: './',
      icons: [
        { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
      ],
    }),
    { headers: { 'Content-Type': 'application/json; charset=utf-8' } },
  );
