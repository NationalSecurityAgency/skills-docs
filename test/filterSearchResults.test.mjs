import assert from 'node:assert/strict'
import { test } from 'node:test'
import { filterSearchResults, normalizeSearchQuery } from '../docs/.vuepress/public/docs-search/filterSearchResults.mjs'

function hit(content, words = [0]) {
    return { words, data: async () => ({ content }) }
}

function responseWith(...results) {
    return { results, unfilteredResultCount: results.length }
}

test('rejects a long query that only matched a one-letter command-line flag', async () => {
    const response = responseWith(hit('curl -d payload', [1]), hit('java -D', [1]))
    const filtered = await filterSearchResults('djaejlejaflejelkajleajlkfejleajfeljaflejalajfelka', response)

    assert.deepEqual(filtered, responseWith())
    assert.equal(response.results.length, 2)
})

for (const [query, word] of [
    ['quizz', 'quizzes'],
    ['quizzes', 'quiz'],
    ['maxProjectsPerAdmin', 'skills.config.ui.maxProjectsPerAdmin=25'],
    ['javax.net.ssl.keyStore', '-Djavax.net.ssl.keyStore=/certs/keyStore.p12'],
    ['/oauth/token', '/oauth/token'],
    ['cafe', 'café'],
    ['-d', '-d'],
]) {
    test(`keeps a meaningful match for ${query}`, async () => {
        const response = responseWith(hit(word))

        assert.equal(await filterSearchResults(query, response), response)
    })
}

test('splits punctuation for Pagefind while preserving quoted phrases and identifier underscores', () => {
    assert.equal(normalizeSearchQuery('client-certificate'), 'client certificate')
    assert.equal(normalizeSearchQuery('javax.net.ssl.keyStore'), 'javax net ssl keyStore')
    assert.equal(normalizeSearchQuery('first_name'), 'first_name')
    assert.equal(normalizeSearchQuery('"client-certificate"'), '"client-certificate"')
    assert.equal(normalizeSearchQuery(null), null)
})

test('requires matches for every substantive query term', async () => {
    const onlyClient = hit('client certificate', [0])
    const both = hit('client certificate', [0, 1])
    const hyphenated = hit('client-certificate')
    const response = responseWith(onlyClient, both, hyphenated)

    for (const query of ['client-certificate', 'client certificate', 'a client certificate']) {
        assert.deepEqual(await filterSearchResults(query, response), responseWith(both, hyphenated))
    }
    assert.deepEqual(await filterSearchResults('a djaejlejaflejelkajl', responseWith(hit('a'), hit('-d'))), responseWith())
})

test('checks the matched word positions and keeps valid lower-ranked hits in order', async () => {
    const irrelevant = hit('configuration c', [1])
    const firstRelevant = hit('see configurations', [1])
    const anotherIrrelevant = hit('-c')
    const secondRelevant = hit('configure')
    const response = responseWith(irrelevant, firstRelevant, anotherIrrelevant, secondRelevant)

    assert.deepEqual(await filterSearchResults('configuration', response), responseWith(firstRelevant, secondRelevant))
})

test('drops weak lower-ranked hits even when the top hit matches', async () => {
    const topHit = hit('authorization')
    const weakHit = hit('authorization author', [1])
    const anotherMatch = hit('authorize')
    const response = responseWith(topHit, weakHit, anotherMatch)

    assert.deepEqual(await filterSearchResults('authorization', response), responseWith(topHit, anotherMatch))
})

test('checks 20 candidates at a time and keeps relevant hits from later batches', async (t) => {
    const weakHit = hit('SkillTree')
    const optionHit = hit('skillTreeServiceUrl')
    const candidates = Array.from({ length: 20 }, () => weakHit)
    candidates[3] = optionHit
    const lowerRankedData = t.mock.fn(async () => ({ content: 'skillTreeServiceUrl' }))
    const lowerRanked = Array.from({ length: 22 }, () => ({ words: [0], data: lowerRankedData }))
    lowerRanked[0] = weakHit
    const response = responseWith(...candidates, ...lowerRanked)

    const filtered = await filterSearchResults('skillTreeServiceUrl', response)

    assert.equal(lowerRankedData.mock.callCount(), 0)
    assert.deepEqual(filtered.results, [optionHit])

    const more = await filtered.loadMore()
    assert.equal(lowerRankedData.mock.callCount(), 19)
    assert.deepEqual(more.results, [optionHit, ...lowerRanked.slice(1, 20)])
    assert.equal(more.unfilteredResultCount, 20)

    const last = await more.loadMore()
    assert.equal(lowerRankedData.mock.callCount(), 21)
    assert.deepEqual(last, responseWith(optionHit, ...lowerRanked.slice(1)))
})

test('an empty batch can still have unchecked candidates', async () => {
    const weakHit = hit('a')
    const response = responseWith(...Array(41).fill(weakHit))
    const first = await filterSearchResults('a configuration', response)
    const second = await first.loadMore()

    assert.deepEqual(first.results, [])
    assert.deepEqual(second.results, [])
    assert.deepEqual(await second.loadMore(), responseWith())
})

test('leaves exact, empty and punctuation-only queries to Pagefind', async (t) => {
    const data = t.mock.fn(async () => ({ content: 'quoted phrase' }))
    const response = responseWith({ words: [0, 1], data })

    for (const query of ['"quoted phrase"', '', '   ', '!?', null]) {
        assert.equal(await filterSearchResults(query, response), response)
    }
    assert.equal(data.mock.callCount(), 0)
    assert.deepEqual(await filterSearchResults('missing', responseWith()), responseWith())
})

test('leaves ranked results available if the first fragment cannot be fetched', async () => {
    const unavailable = { words: [0], data: async () => { throw new Error('Network error') } }
    const response = responseWith(unavailable, hit('configuration'))

    assert.equal(await filterSearchResults('configuration', response), response)
})
