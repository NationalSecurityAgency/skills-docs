const candidateBatchSize = 20
const exactQuery = /^\s*".+"\s*$/
const commonWords = new Set([
    'a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'for', 'from', 'in', 'is', 'it',
    'of', 'on', 'or', 'that', 'the', 'this', 'to', 'was', 'were', 'with', 'you', 'your',
])
const searchTerms = (text) => text?.match(/[\p{L}\p{M}\p{N}\p{Pc}]+/gu) ?? []
const normalizeWord = (word) => word.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')

export function normalizeSearchQuery(query) {
    if (exactQuery.test(query)) return query

    // Pagefind indexes the parts of hyphenated words and dotted keys separately.
    return searchTerms(query).join(' ') || query
}

export function searchQueryWords(query) {
    const terms = searchTerms(query).map(normalizeWord).filter(Boolean)
    // Keep prefix completion and stemming, but don't let Pagefind backtrack
    // a whole query to a tiny prefix (for example, arbitrary text to `-d`).
    const substantiveTerms = terms.filter((term) => !commonWords.has(term))
    const prefixes = substantiveTerms.map((term) => {
        const length = Math.max(3, Math.ceil(term.length / 2))
        return term.slice(0, length)
    })
    return { terms, prefixes }
}

export function searchWordForms(word = '') {
    // JVM options attach -D directly to the first part of a property name.
    const property = word.match(/^-D([\p{L}\p{N}\p{Pc}]+)\./u)?.[1]
    const parts = searchTerms(word)
    if (property) parts.push(property)
    return parts.map(normalizeWord)
}

export async function filterSearchResults(query, response) {
    if (!response?.results.length || exactQuery.test(query)) return response

    const { terms, prefixes } = searchQueryWords(query)
    if (!terms.length) return response

    async function hasMeaningfulMatch(result) {
        const data = await result.data().catch(() => null)
        if (!data) return true

        const words = data.content.split(' ')
        const forms = result.words.flatMap((position) => searchWordForms(words[position]))
        if (!prefixes.length) return terms.every((term) => forms.includes(term))
        return prefixes.every((prefix) => forms.some((form) => form.startsWith(prefix)))
    }

    async function checkBatch(start, previousResults) {
        const end = start + candidateBatchSize
        const candidates = response.results.slice(start, end)
        const matches = await Promise.all(candidates.map(hasMeaningfulMatch))
        const results = [...previousResults, ...candidates.filter((_, index) => matches[index])]
        if (results.length === response.results.length) return response

        const filtered = { ...response, results, unfilteredResultCount: results.length }
        if (end < response.results.length) {
            filtered.loadMore = () => checkBatch(end, results)
        }
        return filtered
    }

    // Relevance needs the fragment text; check more candidates only on request.
    return checkBatch(0, [])
}
