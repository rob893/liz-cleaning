import type { APIRoute } from 'astro';
import {indexable} from '../data/seo';
export const GET:APIRoute=({site})=>new Response('User-agent: *\n'+(indexable?'Allow: /\nSitemap: '+new URL('/sitemap.xml',site).href+'\n':'Disallow: /\n'));
