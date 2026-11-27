import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
      images: [`${SITE_URL}/img/og-pulso-1200x630.jpg`, `${SITE_URL}/img/experiencia-palco.jpg`, `${SITE_URL}/img/experiencia-nfc.jpg`],
    },
  ];
}
