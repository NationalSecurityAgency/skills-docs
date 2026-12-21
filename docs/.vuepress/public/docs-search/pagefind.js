import { createInstance as createPagefindInstance } from '../pagefind/pagefind.js'
// The default nginx MIME map recognizes .js but not .mjs for browser modules.
import { filterSearchResults, normalizeSearchQuery, searchQueryWords } from './filterSearchResults.js'
import { linkAuthSection } from './linkAuthSection.js'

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
