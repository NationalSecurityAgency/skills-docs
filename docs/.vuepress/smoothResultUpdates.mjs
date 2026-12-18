export function smoothResultUpdates(modal) {
    const { Element, MutationObserver } = modal.ownerDocument.defaultView
    let previousResults
    let loadingTimer

    function clearPreviousResults() {
        clearTimeout(loadingTimer)
        previousResults?.remove()
        previousResults = undefined
    }

    const observer = new MutationObserver((changes) => {
        const results = modal.querySelector('pagefind-results > .pf-results:not(.docs-search-previous-results)')
        if (!results || !modal.isOpen || !modal.querySelector('input')?.value.trim()) {
            clearPreviousResults()
            return
        }

        // Pagefind clears its list at the start of a search, then lazily loads each result.
        const removedResults = changes.filter(({ target }) => target === results)
            .flatMap(({ removedNodes }) => [...removedNodes])
            .filter((node) => node instanceof Element && node.matches('.pf-result:not([aria-hidden])'))

        if (!previousResults && removedResults.length) {
            previousResults = results.cloneNode(false)
            previousResults.classList.add('docs-search-previous-results')
            previousResults.setAttribute('aria-hidden', 'true')
            previousResults.inert = true
            previousResults.append(...removedResults.map((result) => result.cloneNode(true)))
            results.after(previousResults)
            // On a slow request, let Pagefind show its normal loading state.
            loadingTimer = setTimeout(clearPreviousResults, 500)
        }

        if (!previousResults || results.getAttribute('aria-busy') === 'true') return

        const viewport = results.closest('pagefind-modal-body').getBoundingClientRect()
        const visiblePlaceholder = [...results.children].some((result) => {
            if (!result.matches('.pf-result[aria-hidden="true"]')) return false
            const bounds = result.getBoundingClientRect()
            return bounds.top < viewport.bottom && bounds.bottom > viewport.top
        })
        if (!visiblePlaceholder) clearPreviousResults()
    })

    observer.observe(modal, { childList: true, subtree: true, attributeFilter: ['aria-busy', 'open'] })
    return () => {
        observer.disconnect()
        clearPreviousResults()
    }
}
