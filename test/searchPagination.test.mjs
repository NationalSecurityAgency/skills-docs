import assert from 'node:assert/strict'
import { setImmediate } from 'node:timers/promises'
import { test } from 'node:test'
import { JSDOM } from 'jsdom'
import { searchPagination } from '../docs/.vuepress/searchPagination.mjs'

for (const moveFocus of [false, true]) {
    test(`finishing pagination ${moveFocus ? 'respects a user moving focus' : 'focuses the first new result after rendering'}`, async (t) => {
        const { window } = new JSDOM(`
            <pagefind-modal><dialog open><input value="skill report">
                <pagefind-modal-body><pagefind-results><ul class="pf-results"></ul></pagefind-results></pagefind-modal-body>
            </dialog></pagefind-modal>
        `)
        const modal = window.document.querySelector('pagefind-modal')
        const input = modal.querySelector('input')
        const results = modal.querySelector('pagefind-results')
        const hooks = new Map()
        const next = { results: [{}, {}, {}] }
        const response = { results: next.results.slice(0, 1), loadMore: async () => next }
        modal.instance = {
            searchTerm: input.value,
            on(event, callback) { hooks.set(event, callback) },
            __dispatch__(event, data) { hooks.get(event)(data) },
        }
        const { promise, resolve } = Promise.withResolvers()
        results.results = [null, {
            async load() {
                await promise
                results.querySelector('ul').innerHTML = `
                    <li data-pf-result-index="0"><a class="pf-result-link" href="#old">Old result</a></li>
                    <li data-pf-result-index="1"><a class="pf-result-link" href="#new">First new result</a></li>
                    <li data-pf-result-index="2"><a class="pf-result-link" href="#later">Later result</a></li>
                `
            },
        }]
        const disconnect = searchPagination(modal)
        t.after(() => {
            disconnect()
            window.close()
        })

        hooks.get('results')(response)
        const button = modal.querySelector('.docs-search-more')
        button.focus()
        button.click()
        await setImmediate()
        assert.equal(window.document.activeElement, button)
        assert.equal(button.hidden, false)

        if (moveFocus) input.focus()
        resolve()
        await setImmediate()
        assert.equal(button.hidden, true)
        assert.equal(window.document.activeElement, moveFocus ? input : results.querySelector('[href="#new"]'))
    })
}
