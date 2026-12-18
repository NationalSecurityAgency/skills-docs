import { createInstance as createPagefindInstance } from '../pagefind/pagefind.js'
import { filterSearchResults, normalizeSearchQuery } from './filterSearchResults.mjs'
import { linkAuthSection } from './linkAuthSection.mjs'

export function createInstance(options) {
    const pagefind = createPagefindInstance(options)

    return {
        ...pagefind,
        async search(query, searchOptions) {
            const normalizedQuery = normalizeSearchQuery(query)
            const response = await pagefind.search(normalizedQuery, searchOptions)
            const results = response.results.map((result) => ({
                ...result,
                data: async () => linkAuthSection(await result.data()),
            }))
            return filterSearchResults(normalizedQuery, { ...response, results })
        },
    }
}
