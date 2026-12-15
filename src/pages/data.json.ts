import type { APIRoute } from 'astro';
import { loadSiteData } from '../lib/data';

export const GET: APIRoute = async () =>
  new Response(JSON.stringify(await loadSiteData()), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
