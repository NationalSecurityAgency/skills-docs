export function searchPagination(modal) {
    const { instance, ownerDocument } = modal
    const button = ownerDocument.createElement('button')
    button.type = 'button'
    button.className = 'docs-search-more'

    // Pagefind uses this translation for both the summary and screen reader announcements.
    const translate = instance.translate
    instance.translate = function (key, replacements) {
        if (key === 'zero_results' && this.searchResult?.loadMore && !this.searchResult.results.length) {
            return 'No matches in the results checked so far. More results can be checked.'
        }
        return translate.call(this, key, replacements)
    }

    let current
    let focusBatch
    function update(response) {
        focusBatch = undefined
        current = response?.loadMore ? response : undefined
        button.hidden = !current
        button.removeAttribute('aria-disabled')
        button.textContent = 'Load more results'
    }

    update()
    modal.querySelector('pagefind-modal-body').append(button)
    instance.on('loading', () => update(), modal)
    instance.on('results', (response) => {
        if (response !== focusBatch && modal.querySelector('input')?.value === instance.searchTerm) update(response)
    }, modal)
    const clearPagination = () => update()
    modal.addEventListener('input', clearPagination)

    button.addEventListener('click', async () => {
        const response = current
        if (!response || button.hasAttribute('aria-disabled')) return

        button.setAttribute('aria-disabled', 'true')
        button.textContent = 'Loading more results…'
        let next
        try {
            next = await response.loadMore()
        } catch {
            if (current === response) {
                update(response)
                button.textContent = 'Retry loading results'
            }
            return
        }
        const dialog = modal.querySelector('dialog')
        if (current !== response || !dialog?.open) return

        const firstNewIndex = response.results.length
        const hasNewResults = next.results.length > firstNewIndex
        if (!next.loadMore && ownerDocument.activeElement === button) {
            if (hasNewResults) focusBatch = next
            else modal.querySelector('input').focus({ preventScroll: true })
        }
        if (focusBatch !== next) update(next)
        // Publish through Pagefind's results hook so its results, summary and announcements stay in sync.
        instance.searchResult = next
        if (hasNewResults || (!next.loadMore && !next.results.length)) {
            instance.__dispatch__('results', next)
        }

        if (focusBatch !== next) return
        const results = modal.querySelector('pagefind-results')
        // Pagefind normally waits for the result's placeholder to enter the viewport before loading it.
        await results?.results[firstNewIndex]?.load()
        if (focusBatch !== next) return

        if (dialog.open && ownerDocument.activeElement === button) {
            const link = results.querySelector(`.pf-results > [data-pf-result-index="${firstNewIndex}"] .pf-result-link`)
            if (link) link.focus()
            else modal.querySelector('input').focus({ preventScroll: true })
        }
        update(next)
    })

    return () => {
        update()
        instance.translate = translate
        modal.removeEventListener('input', clearPagination)
        button.remove()
        // Pagefind removes hooks owned by the modal when it disconnects.
    }
}
