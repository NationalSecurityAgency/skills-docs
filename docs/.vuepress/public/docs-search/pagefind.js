import { createInstance as createPagefindInstance } from '../pagefind/pagefind.js'
import { filterSearchResults, normalizeSearchQuery, searchQueryWords } from './filterSearchResults.mjs'
import { linkAuthSection } from './linkAuthSection.mjs'

export function createInstance(options) {
    const pagefind = createPagefindInstance(options)

    return {
        ...pagefind,
        async search(query, searchOptions) {
            const normalizedQuery = normalizeSearchQuery(query)
            const { prefixes } = searchQueryWords(normalizedQuery)
            const response = await pagefind.search(normalizedQuery, searchOptions)
            const results = response.results.map((result) => ({
                ...result,
                data: async () => linkAuthSection(await result.data(), prefixes),
            }))
            return filterSearchResults(normalizedQuery, { ...response, results })
        },
    }
}
