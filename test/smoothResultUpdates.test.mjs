import assert from 'node:assert/strict'
import { setImmediate } from 'node:timers/promises'
import { test } from 'node:test'
import { JSDOM } from 'jsdom'
import { smoothResultUpdates } from '../docs/.vuepress/smoothResultUpdates.mjs'

function setup(t) {
    const { window } = new JSDOM(`
        <pagefind-modal open>
            <input value="quizzes">
            <pagefind-modal-body>
                <pagefind-results>
                    <ul class="pf-results" aria-busy="false">
                        <li class="pf-result"><a href="/quiz.html">Quiz</a></li>
                        <li class="pf-result" aria-hidden="true"></li>
                    </ul>
                </pagefind-results>
            </pagefind-modal-body>
        </pagefind-modal>
    `)
    const modal = window.document.querySelector('pagefind-modal')
    Object.defineProperty(modal, 'isOpen', { get: () => modal.hasAttribute('open') })
    const results = modal.querySelector('.pf-results')
    const input = modal.querySelector('input')
    modal.querySelector('pagefind-modal-body').getBoundingClientRect = () => ({ top: 0, bottom: 100 })

    const disconnect = smoothResultUpdates(modal)
    t.after(() => {
        disconnect()
        window.close()
    })

    return {
        modal,
        input,
        results,
        disconnect,
        previousResults: () => modal.querySelector('.docs-search-previous-results'),
        async beginSearch() {
            results.replaceChildren()
            results.setAttribute('aria-busy', 'true')
            await setImmediate()
        },
        placeholder(top, bottom) {
            const element = window.document.createElement('li')
            element.className = 'pf-result'
            element.setAttribute('aria-hidden', 'true')
            element.getBoundingClientRect = () => ({ top, bottom })
            return element
        },
    }
}

test('keeps an inert copy of the previous results until visible results finish loading', async (t) => {
    const search = setup(t)
    await search.beginSearch()

    const previous = search.previousResults()
    assert.equal(previous.textContent, 'Quiz')
    assert.equal(previous.children.length, 1)
    assert.equal(previous.getAttribute('aria-hidden'), 'true')
    assert.equal(previous.inert, true)

    const visible = search.placeholder(0, 40)
    const offscreen = search.placeholder(100, 140)
    search.results.append(visible, offscreen)
    search.results.setAttribute('aria-busy', 'false')
    await setImmediate()
    assert.equal(search.previousResults(), previous)

    const loaded = search.modal.ownerDocument.createElement('li')
    loaded.className = 'pf-result'
    loaded.textContent = 'Quizzes and Surveys'
    visible.replaceWith(loaded)
    await setImmediate()

    assert.equal(search.previousResults(), null)
    assert.deepEqual([...search.results.children], [loaded, offscreen])
})

test('drops the previous results when the new search has no matches', async (t) => {
    const search = setup(t)
    await search.beginSearch()
    assert.ok(search.previousResults())

    search.results.setAttribute('aria-busy', 'false')
    await setImmediate()

    assert.equal(search.previousResults(), null)
})

test('shows the normal loading state if results take too long', async (t) => {
    t.mock.timers.enable({ apis: ['setTimeout'] })
    const search = setup(t)
    await search.beginSearch()

    t.mock.timers.tick(499)
    assert.ok(search.previousResults())
    t.mock.timers.tick(1)
    assert.equal(search.previousResults(), null)
    assert.equal(search.results.getAttribute('aria-busy'), 'true')
})

test('does not keep stale results when the query is cleared', async (t) => {
    const search = setup(t)
    await search.beginSearch()
    assert.ok(search.previousResults())

    search.input.value = ''
    search.results.setAttribute('aria-busy', 'false')
    await setImmediate()

    assert.equal(search.previousResults(), null)
})

test('removes the previous results when the dialog closes', async (t) => {
    const search = setup(t)
    await search.beginSearch()
    assert.ok(search.previousResults())

    search.modal.removeAttribute('open')
    await setImmediate()

    assert.equal(search.previousResults(), null)
})

test('cleans up the pending update and stops observing when disconnected', async (t) => {
    const search = setup(t)
    await search.beginSearch()
    const previous = search.previousResults()
    const oldResult = previous.firstElementChild

    search.disconnect()
    assert.equal(search.previousResults(), null)

    search.results.append(oldResult)
    await search.beginSearch()
    assert.equal(search.previousResults(), null)
})
