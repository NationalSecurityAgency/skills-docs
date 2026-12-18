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
    function update(response) {
        current = response?.loadMore ? response : undefined
        button.hidden = !current
        button.removeAttribute('aria-disabled')
        button.textContent = 'Load more results'
    }

    update()
    modal.querySelector('pagefind-modal-body').append(button)
    instance.on('loading', () => update(), modal)
    instance.on('results', (response) => {
        if (modal.querySelector('input')?.value === instance.searchTerm) update(response)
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
        if (current !== response || !modal.querySelector('dialog')?.open) return

        if (!next.loadMore && ownerDocument.activeElement === button) {
            modal.querySelector('input').focus({ preventScroll: true })
        }
        update(next)
        // Publish through Pagefind's results hook so its results, summary and announcements stay in sync.
        instance.searchResult = next
        if (next.results.length !== response.results.length || (!next.loadMore && !next.results.length)) {
            instance.__dispatch__('results', next)
        }
    })

    return () => {
        update()
        instance.translate = translate
        modal.removeEventListener('input', clearPagination)
        button.remove()
        // Pagefind removes hooks owned by the modal when it disconnects.
    }
}
