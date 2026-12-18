export function linkAuthSection(data) {
    const anchors = data.anchors ?? []
    const locationsById = new Map(anchors.map(({ id, location }) => [id, location]))
    const panels = []
    for (const { id, location } of anchors) {
        const end = locationsById.get(`${id}-search-end`)
        if (end > location) panels.push({ start: location, end })
    }
    if (!panels.length) return data

    let url
    let bestScore = 0
    // Pagefind can group text after a panel under its final heading. Score those matches separately.
    for (const section of data.sub_results ?? []) {
        const sectionStart = section.anchor?.location
        const panel = panels.find(({ start, end }) => start <= sectionStart && sectionStart < end)
        let panelScore = 0
        let pageScore = 0
        for (const { location, balanced_score } of section.weighted_locations) {
            if (panel && location < panel.end) panelScore += balanced_score
            else pageScore += balanced_score
        }
        if (panelScore > bestScore) {
            bestScore = panelScore
            url = section.url
        }
        if (pageScore >= bestScore) {
            bestScore = pageScore
            url = undefined
        }
    }

    if (!url) return data
    return { ...data, url, meta: data.meta?.url ? { ...data.meta, url } : data.meta }
}
