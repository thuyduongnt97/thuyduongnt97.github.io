import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import test from 'node:test'
import { awards, education, otherProjects, person, projects, seo, skills, stats, timeline, workStyle } from '../src/data/cv.js'

const root = new URL('../', import.meta.url)
const decode = (html) => html
  .replace(/<[^>]+>/g, ' ')
  .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/\s+/g, ' ')
const cvText = decode(readFileSync(new URL('public/cv-thuyduong.html', root), 'utf8'))
const cvTextEn = decode(readFileSync(new URL('public/cv-thuyduong-en.html', root), 'utf8'))

/** Duyệt mọi giá trị và trả về các object song ngữ { vi, en }. */
function* bilingual(value, path = '') {
  if (Array.isArray(value)) {
    for (const [i, item] of value.entries()) yield* bilingual(item, `${path}[${i}]`)
  } else if (value && typeof value === 'object') {
    if ('vi' in value) yield [path, value]
    for (const [key, item] of Object.entries(value)) if (key !== 'vi' && key !== 'en') yield* bilingual(item, `${path}.${key}`)
  }
}

test('every number and claim the site shows for a project appears in the CV', () => {
  for (const project of projects) {
    assert.ok(project.cvFacts.length > 0, `${project.id} needs cvFacts`)
    for (const fact of project.cvFacts) {
      assert.ok(cvText.includes(fact), `${project.id}: "${fact}" is on the site but not in public/cv-thuyduong.html`)
    }
  }
})

test('every project bullet on the site is printed word for word in the CV of the same language', () => {
  const cv = { vi: cvText, en: cvTextEn }
  for (const project of projects) {
    for (const lang of ['vi', 'en']) {
      for (const bullet of project.bullets[lang]) {
        assert.ok(cv[lang].includes(decode(bullet).trim()), `${project.id}/${lang}: bullet differs from the CV: "${decode(bullet).trim().slice(0, 80)}…"`)
      }
    }
  }
})

test('the English CV carries the same numbers as the Vietnamese one', () => {
  for (const fact of ['7+ years at VCCorp', '309 widgets across 40 news sites', '92%', '33 MB → 2.5 MB', '2M+ clicks', '30+ interactive ad boxes', '36 admin screens', 'React Native + TypeScript in 3 weeks', '2022, 2023, 2025']) {
    assert.ok(cvTextEn.includes(fact), `"${fact}" missing from the English CV`)
  }
  for (const project of projects) {
    assert.ok(cvTextEn.includes(project.period.en), `${project.id}: period "${project.period.en}" not in the English CV`)
  }
  assert.ok(!/Thakral|Why This Role/.test(cvTextEn), 'the English CV must not name a specific employer application')
})

test('no "solo" claims: the work was AI-assisted, so neither the CVs nor the site say it was done alone', () => {
  const siteText = JSON.stringify({ person, projects, otherProjects, timeline, workStyle })
  for (const [name, text] of [['Vietnamese CV', cvText], ['English CV', cvTextEn], ['site data', siteText]]) {
    assert.ok(!/một mình|single-handed|\bsolo\b|7[.,]900/i.test(text), `${name} still has a solo claim or the line count`)
  }
})

test('mentoring is one teammate across both projects, stated once in each CV', () => {
  assert.equal(cvText.split('hướng dẫn 1 thành viên').length - 1, 1, 'Vietnamese CV should mention the mentee once (summary), not per project')
  assert.equal(cvTextEn.split('mentoring one teammate').length - 1, 1, 'English CV should mention the mentee once (summary), not per project')
  assert.ok(cvText.includes('hướng dẫn 1 thành viên (giao việc, review code) ở cả hai dự án'))
  assert.ok(cvTextEn.includes('mentoring one teammate across both (task assignment, code review)'))
})

test('headline stats match the CV', () => {
  for (const fact of ['7+ năm tại VCCorp', '309 box', '92%', '33 MB → 2,5 MB', '2 triệu+', '30+ box', '2022, 2023, 2025']) {
    assert.ok(cvText.includes(fact), `"${fact}" missing from the CV`)
  }
  assert.deepEqual(stats.map((s) => s.id), ['years', 'widgets', 'geojson', 'clicks', 'boxes', 'awards'])
})

test('project periods are the ones printed in the CV', () => {
  for (const project of projects) {
    assert.ok(cvText.includes(project.period.vi), `${project.id}: period "${project.period.vi}" not in the CV`)
  }
})

test('every bilingual string has both Vietnamese and English text', () => {
  const data = { person, stats, projects, otherProjects, timeline, skills, workStyle, education, awards }
  let count = 0
  for (const [path, value] of bilingual(data)) {
    count++
    const ok = (v) => (Array.isArray(v) ? v.length > 0 && v.every((s) => s.trim()) : typeof v === 'string' && v.trim())
    assert.ok(ok(value.vi), `${path}.vi is empty`)
    assert.ok(ok(value.en), `${path}.en is empty`)
    if (Array.isArray(value.vi)) assert.equal(value.vi.length, value.en.length, `${path}: vi/en lists differ in length`)
  }
  assert.ok(count > 50)
})

test('screenshots exist and links are absolute or site-relative', () => {
  for (const project of projects) {
    for (const screen of project.screens ?? []) {
      assert.ok(existsSync(new URL(`public/${screen.src}`, root)), `missing ${screen.src}`)
    }
    for (const link of project.links) {
      assert.match(link.url, /^(https:\/\/|\/)/, `${project.id}: bad link ${link.url}`)
      if (link.url.startsWith('/')) assert.ok(existsSync(new URL(`public${link.url}`, root)), `missing ${link.url}`)
    }
  }
})

test('timeline runs from newest to oldest and the CV file links exist', () => {
  const year = (date) => Number(date.match(/(\d{4})(?!.*\d{4})/)[1])
  const years = timeline.map((step) => year(step.date.split('–')[0]))
  assert.deepEqual(years, [...years].sort((a, b) => b - a))
  for (const file of [person.cvPdf, person.cvHtml].flatMap((links) => [links.vi, links.en])) {
    assert.ok(existsSync(new URL(`public${file}`, root)), `missing ${file}`)
  }
  assert.ok(seo.description.length <= 170, 'meta description should stay under ~170 characters')
})
