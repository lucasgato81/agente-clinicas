import type { MetadataRoute } from 'next';

const BASE_URL = 'https://odontoshield.com.br';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = '2026-12-01';

  return [
    {
      url: `${BASE_URL}/lp`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1.0,
      images: [`${BASE_URL}/og-image.jpg`, `${BASE_URL}/logo-dark.jpg`],
    },
    {
      url: BASE_URL,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.8,
      images: [`${BASE_URL}/og-image.jpg`],
    },
    {
      url: `${BASE_URL}/rastrear`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
  ];
}
