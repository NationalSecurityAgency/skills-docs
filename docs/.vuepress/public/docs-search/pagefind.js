import { createInstance as createPagefindInstance } from '../pagefind/pagefind.js'
import { filterSearchResults } from './filterSearchResults.mjs'
import { linkAuthSection } from './linkAuthSection.mjs'

export function createInstance(options) {
    const pagefind = createPagefindInstance(options)

    return {
        ...pagefind,
        async search(query, searchOptions) {
            const response = await pagefind.search(query, searchOptions)
            const results = response.results.map((result) => ({
                ...result,
                data: async () => linkAuthSection(await result.data()),
            }))
            return filterSearchResults(query, { ...response, results })
        },
    }
}
