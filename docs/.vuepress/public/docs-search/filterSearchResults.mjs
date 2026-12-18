const candidateBatchSize = 20
const normalizeWord = (word) => word.toLowerCase().normalize('NFD').replace(/[^\p{L}\p{N}_]/gu, '')

export async function filterSearchResults(query, response) {
    if (!response?.results.length || /^\s*".+"\s*$/.test(query)) return response

    // Keep prefix completion and stemming, but don't let Pagefind backtrack
    // a whole query to a tiny prefix (for example, arbitrary text to `-d`).
    const prefixes = query?.split(/\s+/u).map(normalizeWord).filter(Boolean).map((word) => {
        const length = Math.min(word.length, Math.max(3, Math.ceil(word.length / 2)))
        return word.slice(0, length)
    })
    if (!prefixes?.length) return response

    async function hasMeaningfulMatch(result) {
        const data = await result.data().catch(() => null)
        if (!data) return true

        const words = data.content.split(' ')
        return result.words.some((position) => {
            const word = words[position] ?? ''
            // Pagefind can match a field name inside a dotted configuration key.
            const forms = [word, ...word.split(/[^\p{L}\p{M}\p{N}]+/u)].map(normalizeWord)
            return prefixes.some((prefix) => forms.some((form) => form.startsWith(prefix)))
        })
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
