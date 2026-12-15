// base 경로(astro.config의 base)를 붙인 내부 링크를 만든다.
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (path = '/') => `${BASE}${path.startsWith('/') ? path : '/' + path}`;
