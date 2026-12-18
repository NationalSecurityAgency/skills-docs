import { searchWordForms } from './filterSearchResults.mjs'

const compare = (a, b) => Number(a.matchesAll) - Number(b.matchesAll) || a.score - b.score

export function linkAuthSection(data, prefixes = []) {
    const anchors = data.anchors ?? []
    const locationsById = new Map(anchors.map(({ id, location }) => [id, location]))
    const panels = []
    for (const { id, location } of anchors) {
        const end = locationsById.get(`${id}-search-end`)
        if (end > location) panels.push({ start: location, end })
    }
    if (!panels.length) return data

    const panelAt = (location) => panels.find(({ start, end }) => start <= location && location < end)
    const pageAnchors = anchors.filter(({ location, title, text }) =>
        (title || text?.trim()) && !panelAt(location))
    const sections = data.sub_results ?? []
    const pageUrl = data.meta?.url || data.url
    const words = data.content?.split(' ') ?? []
    const sectionsByUrl = new Map()
    let url
    let bestMatch = { matchesAll: false, score: 0 }

    function rank(locations) {
        const forms = prefixes.length ? locations.flatMap(({ location }) => searchWordForms(words[location])) : []
        return {
            matchesAll: prefixes.length > 0 && prefixes.every((prefix) => forms.some((form) => form.startsWith(prefix))),
            score: locations.reduce((total, { balanced_score }) => total + balanced_score, 0),
        }
    }

    // Pagefind can group shared text under a panel heading. Score in-panel and shared matches separately.
    for (const section of sections) {
        const panel = panelAt(section.anchor?.location)
        const panelLocations = []
        const pageLocations = []
        for (const match of section.weighted_locations) {
            const inPanel = panel && panel.start <= match.location && match.location < panel.end
            if (inPanel) panelLocations.push(match)
            else pageLocations.push(match)
        }
        const panelMatch = rank(panelLocations)
        const pageMatch = rank(pageLocations)
        if (compare(panelMatch, bestMatch) > 0) {
            bestMatch = panelMatch
            url = section.url
        }
        if (compare(pageMatch, bestMatch) >= 0) {
            bestMatch = pageMatch
            url = undefined
        }

        let linked = section
        let match = panel ? panelMatch : pageMatch
        if (panel && pageLocations.length && compare(pageMatch, panelMatch) >= 0) {
            const firstPageMatch = Math.min(...pageLocations.map(({ location }) => location))
            const anchor = pageAnchors.findLast(({ location }) => location <= firstPageMatch)
            linked = {
                ...section,
                anchor,
                title: anchor ? anchor.title || anchor.text : data.meta?.title,
                url: anchor ? `${pageUrl.split('#')[0]}#${encodeURIComponent(anchor.id)}` : pageUrl,
            }
            match = pageMatch
        }

        const existing = sectionsByUrl.get(linked.url)
        if (!existing) {
            sectionsByUrl.set(linked.url, { linked, match })
            continue
        }

        // Keep the best excerpt, but preserve all hits for Pagefind's location-count ranking.
        const winner = compare(match, existing.match) > 0 ? { linked, match } : existing
        const weighted_locations = [...existing.linked.weighted_locations, ...linked.weighted_locations]
        sectionsByUrl.set(linked.url, {
            match: winner.match,
            linked: { ...winner.linked, weighted_locations, locations: weighted_locations.map(({ location }) => location) },
        })
    }

    const sub_results = [...sectionsByUrl.values()].map(({ linked }) => linked)
    if (!url && sections.length === sub_results.length &&
        sections.every((section, index) => section === sub_results[index])) return data
    return {
        ...data,
        sub_results,
        url: url ?? data.url,
        meta: url && data.meta?.url ? { ...data.meta, url } : data.meta,
    }
}
