// /themes/<id>/DESIGN.md : 내려받거나 AI 도구가 주소로 바로 읽을 수 있는 파일.
import type { APIRoute, GetStaticPaths } from 'astro';
import { loadSiteData } from '../../../lib/data';

export const getStaticPaths: GetStaticPaths = async () =>
  (await loadSiteData()).themes.map((t) => ({ params: { id: t.id }, props: { designMd: t.designMd } }));

export const GET: APIRoute = ({ props }) =>
  new Response(props.designMd as string, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
