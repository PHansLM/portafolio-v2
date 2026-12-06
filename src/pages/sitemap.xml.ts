import type { APIRoute } from 'astro';
import { PROJECTS } from '../data/portfolio';

export const GET: APIRoute = ({ site }) => {
  const baseUrl = (site?.toString() || 'https://portafolio-eta-livid.vercel.app').replace(/\/$/, '');
  const lastmod = '2026-12-06';

  const pairs: Array<{ es: string; en: string; priority: string }> = [
    { es: '/', en: '/en/', priority: '1.0' },
    ...PROJECTS.es.map((project) => ({
      es: `/proyectos/${project.slug}`,
      en: `/en/projects/${project.slug}`,
      priority: project.featured ? '0.9' : '0.7',
    })),
  ];

  const urlsXml = pairs
    .flatMap(({ es, en, priority }) => {
      const esUrl = `${baseUrl}${es}`;
      const enUrl = `${baseUrl}${en}`;
      return [
        `  <url>
    <loc>${esUrl}</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>${priority}</priority>
    <xhtml:link rel="alternate" hreflang="es" href="${esUrl}" />
    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${esUrl}" />
  </url>`,
        `  <url>
    <loc>${enUrl}</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>${priority}</priority>
    <xhtml:link rel="alternate" hreflang="es" href="${esUrl}" />
    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${esUrl}" />
  </url>`,
      ];
    })
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlsXml}
</urlset>
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
