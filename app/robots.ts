import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/'],
        disallow: ['/api/', '/.next/', '/node_modules/', '/*.json$'],
      },
      {
        userAgent: 'Googlebot',
        allow: ['/'],
        crawlDelay: 1,
      },
      {
        userAgent: 'Bingbot',
        allow: ['/'],
        crawlDelay: 1,
      },
    ],
    sitemap: 'https://campuslink.ng/sitemap.xml',
  }
}
