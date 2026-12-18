export function linkAuthSection(data) {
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
    let url
    let bestScore = 0
    // Pagefind can group shared text under a panel heading. Score in-panel and shared matches separately.
    const sub_results = sections.map((section) => {
        const panel = panelAt(section.anchor?.location)
        let panelScore = 0
        let pageScore = 0
        let firstPageMatch = Infinity
        for (const { location, balanced_score } of section.weighted_locations) {
            if (panel && panel.start <= location && location < panel.end) panelScore += balanced_score
            else {
                pageScore += balanced_score
                firstPageMatch = Math.min(firstPageMatch, location)
            }
        }
        if (panelScore > bestScore) {
            bestScore = panelScore
            url = section.url
        }
        if (pageScore >= bestScore) {
            bestScore = pageScore
            url = undefined
        }
        if (!panel || pageScore < panelScore || firstPageMatch === Infinity) return section

        const anchor = pageAnchors.findLast(({ location }) => location <= firstPageMatch)
        return {
            ...section,
            anchor,
            title: anchor ? anchor.title || anchor.text : data.meta?.title,
            url: anchor ? `${pageUrl.split('#')[0]}#${encodeURIComponent(anchor.id)}` : pageUrl,
        }
    })

    if (!url && sections.every((section, index) => section === sub_results[index])) return data
    return {
        ...data,
        sub_results,
        url: url ?? data.url,
        meta: url && data.meta?.url ? { ...data.meta, url } : data.meta,
    }
}
