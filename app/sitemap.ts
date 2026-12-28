import type { MetadataRoute } from 'next'

const baseUrl = 'https://www.zeropluskiew.pl'

// Nowe miasta i poradniki dopisuj zgodnie z ich adresami w witrynie.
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

const guides = [
  'jak-pozbyc-sie-pluskiew-domowych-szybko',
  'pluskwy-w-domu-co-robic',
  'jak-sprawdzic-czy-sa-pluskwy-w-lozku',
  'ugryzienia-pluskwy-jak-wygladaja',
  'pluskwy-objawy-obecnosci',
]

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/',
    '/uslugi/dlafirm',
    '/kontakt',
    ...cities.map(city => `/pluskwy/${city}`),
    ...guides.map(guide => `/poradnik/${guide}`),
  ]

  return paths.map(path => ({ url: baseUrl + path }))
}