import assert from 'node:assert/strict'
import { test } from 'node:test'
import { linkAuthSection } from '../docs/.vuepress/public/docs-search/linkAuthSection.mjs'

const page = '/docs/skills-client/endpoints.html'
const intro = { id: 'introduction', location: 0 }
const parentHeading = { id: 'report-skill-event-endpoint', location: 8, text: 'Report Skill Event Endpoint' }
const panel = { id: 'java-examples-pki', location: 10 }
const heading = { id: 'report-example', location: 15 }
const panelEnd = { id: 'java-examples-pki-search-end', location: 20 }

function section(anchor, location, balanced_score) {
    return { anchor, url: `${page}#${anchor.id}`, weighted_locations: [{ location, balanced_score }] }
}

function result(...sub_results) {
    return { url: page, meta: { url: page, title: 'Programmatic Endpoints' },
        anchors: [intro, parentHeading, panel, heading, panelEnd], sub_results }
}

test('links the main result to the strongest auth match, including nested headings', () => {
    for (const anchor of [panel, heading]) {
        const data = result(section(intro, 5, 1), section(anchor, 17, 5))
        const linked = linkAuthSection(data)

        assert.equal(linked.url, `${page}#${anchor.id}`)
        assert.equal(linked.meta.url, linked.url)
        assert.equal(linked.meta.title, data.meta.title)
        assert.equal(data.url, page)
    }
})

test('keeps the page URL for a stronger page match', () => {
    const pageMatch = result(section(intro, 5, 5), section(panel, 12, 1))
    assert.equal(linkAuthSection(pageMatch), pageMatch)
})

test('links a match after an auth panel to the enclosing page section', () => {
    const afterPanel = result(section(heading, 20, 5))
    const linked = linkAuthSection(afterPanel)

    assert.equal(linked.url, page)
    assert.equal(linked.sub_results[0].url, `${page}#${parentHeading.id}`)
    assert.equal(linked.sub_results[0].title, parentHeading.text)
    assert.equal(linked.sub_results[0].anchor, parentHeading)
    assert.equal(afterPanel.sub_results[0].anchor, heading)
})

test('keeps an auth section link when its in-panel matches are stronger', () => {
    const mixedSection = section(heading, 17, 5)
    mixedSection.weighted_locations.push({ location: 20, balanced_score: 1 })
    const linked = linkAuthSection(result(mixedSection))

    assert.equal(linked.url, mixedSection.url)
    assert.equal(linked.sub_results[0], mixedSection)
})
