import { createInstance as createPagefindInstance } from '../pagefind/pagefind.js'
import { filterSearchResults } from './filterSearchResults.mjs'

export function createInstance(options) {
    const pagefind = createPagefindInstance(options)

    return {
        ...pagefind,
        async search(query, searchOptions) {
            return filterSearchResults(query, await pagefind.search(query, searchOptions))
        },
    }
}
