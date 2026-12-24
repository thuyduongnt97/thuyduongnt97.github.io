import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { awards, education, person, seo } from './src/data/cv.js'

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c])

/** Chèn title, meta SEO/OG và JSON-LD Person từ src/data/cv.js vào index.html. */
function profileMetadata() {
  return {
    name: 'profile-metadata',
    transformIndexHtml() {
      const site = person.website.replace(/\/$/, '')
      const personLd = {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: person.name,
        url: person.website,
        email: `mailto:${person.email}`,
        jobTitle: person.role.vi,
        worksFor: { '@type': 'Organization', name: 'VCCorp' },
        address: { '@type': 'PostalAddress', addressLocality: 'Hà Nội', addressCountry: 'VN' },
        sameAs: [person.github],
        knowsAbout: seo.knowsAbout,
        alumniOf: { '@type': 'EducationalOrganization', name: education.school.vi },
        award: awards.years.map((year) => `${awards.title.vi} ${year}`),
      }

      return [
        { tag: 'title', children: escapeHtml(seo.title) },
        { tag: 'meta', attrs: { name: 'description', content: seo.description } },
        { tag: 'meta', attrs: { name: 'author', content: person.name } },
        { tag: 'link', attrs: { rel: 'canonical', href: person.website } },
        { tag: 'meta', attrs: { property: 'og:type', content: 'profile' } },
        { tag: 'meta', attrs: { property: 'og:title', content: seo.socialTitle } },
        { tag: 'meta', attrs: { property: 'og:description', content: seo.socialDescription } },
        { tag: 'meta', attrs: { property: 'og:url', content: person.website } },
        { tag: 'meta', attrs: { property: 'og:image', content: `${site}/og-image.png` } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
        { tag: 'meta', attrs: { property: 'og:locale', content: 'vi_VN' } },
        { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: `${site}/og-image.png` } },
        {
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          children: JSON.stringify(personLd).replace(/</g, '\\u003c'),
        },
      ]
    },
  }
}

// User site (thuyduongnt97.github.io) chạy ở gốc domain nên base = '/'.
export default defineConfig({
  base: '/',
  plugins: [tailwindcss(), vue(), profileMetadata()],
})
