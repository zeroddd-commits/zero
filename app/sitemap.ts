import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.zeropluskiew.pl'

  const cities = [
    'stalowawola',
    'nisko',
    'rzeszow',
    'lublin',
    'ostrowiecswietokrzyski',
    'krasnik',
    'tarnobrzeg',
    'sandomierz',
    'lezajsk',
    'bilgoraj',
  ]

  return [
    { url: baseUrl },
    ...cities.map(city => ({
      url: `${baseUrl}/pluskwy/${city}`,
    })),
  ]
}