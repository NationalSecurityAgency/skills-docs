import { onMounted, onUnmounted, provide, ref, watch } from 'vue'
import { defineClientConfig, useRouter } from 'vuepress/client'
import PagefindSearch from './PagefindSearch.vue'

const scrollKeys = new Set(['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '])
const alignedHeadingKey = 'skills-docs:aligned-heading'

function getScrollTarget(anchorId) {
    const anchor = document.getElementById(anchorId)
    const targetId = anchor?.dataset.scrollTarget
    return targetId ? document.getElementById(targetId) ?? anchor : anchor
}

function distanceFromHeading(heading) {
    const margin = parseFloat(getComputedStyle(heading).scrollMarginTop) || 0
    const top = window.scrollY + heading.getBoundingClientRect().top - margin
    const page = document.scrollingElement
    const destination = Math.max(0, Math.min(top, page.scrollHeight - page.clientHeight))
    return Math.abs(destination - window.scrollY)
}

function followHeading(headingId) {
    const input = new AbortController()
    const options = { passive: true, signal: input.signal }
    let frame = 0
    const observer = new ResizeObserver(scheduleAlignment)
    let article

    function align() {
        frame = 0
        if (!article) {
            article = document.querySelector('main .vp-doc')
            if (!article) {
                stop()
                return
            }
            observer.observe(article)
            // VuePress resets focus during navigation, before the first frame of the new page.
            window.addEventListener('focusin', (event) => {
                if (!document.getElementById(headingId)?.contains(event.target)) stop()
            }, options)
        }

        const target = getScrollTarget(headingId)
        if (!target || !article.contains(target)) return

        if (distanceFromHeading(target) > 1) {
            target.scrollIntoView({ block: 'start', behavior: 'instant' })
        }
    }

    function scheduleAlignment() {
        if (!frame && !input.signal.aborted) frame = requestAnimationFrame(align)
    }

    function stop() {
        input.abort()
        observer.disconnect()
        cancelAnimationFrame(frame)
    }

    // Browser scroll events also fire for our own scrolls and for layout shifts.
    // Release the heading on reader input instead, so those events don't stop alignment early.
    for (const event of ['wheel', 'touchmove', 'pointerdown']) {
        window.addEventListener(event, stop, options)
    }
    window.addEventListener('keydown', (event) => {
        if (scrollKeys.has(event.key)) stop()
    }, options)

    scheduleAlignment()
    return stop
}

export default defineClientConfig({
    enhance({ app }) {
        if (!__VUEPRESS_DEV__) app.component('SearchBox', PagefindSearch)
    },
    setup() {
        const router = useRouter()
        const authMode = ref()
        provide('skilltree-auth-mode', authMode)
        watch(() => router.currentRoute.value.path, () => {
            authMode.value = undefined
        }, { flush: 'sync' })

        let stopFollowing
        let removeRouteHook
        let removeHistoryListener
        let historyTarget

        function follow(hash) {
            stopFollowing?.()
            // Vue Router has already decoded the fragment.
            stopFollowing = hash ? followHeading(hash.slice(1)) : undefined
        }

        function rememberAlignedHeading() {
            const { hash, fullPath } = router.currentRoute.value
            const target = getScrollTarget(hash.slice(1))
            try {
                if (target?.closest('main .vp-doc') && distanceFromHeading(target) <= 1) {
                    sessionStorage.setItem(alignedHeadingKey, fullPath)
                } else {
                    sessionStorage.removeItem(alignedHeadingKey)
                }
            } catch {
                // Storage can be unavailable; VuePress still owns scroll restoration.
            }
        }

        onMounted(() => {
            // Let VuePress restore the reader's saved position on Back and Forward.
            removeHistoryListener = router.options.history.listen((to, _from, { delta }) => {
                // Native same-page anchor clicks also enter through this listener, with no traversal.
                historyTarget = delta ? to : undefined
                follow()
            })
            removeRouteHook = router.afterEach((to, from, failure) => {
                const restoringHistory = historyTarget &&
                    (historyTarget === to.fullPath || historyTarget === to.redirectedFrom?.fullPath)
                historyTarget = undefined
                if (restoringHistory || (failure && to.fullPath !== from.fullPath)) return
                follow(to.hash)
            })

            // Reloads keep the saved reading position unless it represented the heading itself.
            window.addEventListener('pagehide', rememberAlignedHeading)
            const { hash, fullPath } = router.currentRoute.value
            const navigationType = performance.getEntriesByType('navigation')[0]?.type
            let reloadAtHeading = false
            try {
                reloadAtHeading = sessionStorage.getItem(alignedHeadingKey) === fullPath
                sessionStorage.removeItem(alignedHeadingKey)
            } catch {
                // Preserve the saved reading position if the marker is unavailable.
            }
            if (navigationType !== 'back_forward' && (navigationType !== 'reload' || reloadAtHeading)) {
                follow(hash)
            }
        })

        onUnmounted(() => {
            window.removeEventListener('pagehide', rememberAlignedHeading)
            stopFollowing?.()
            removeRouteHook?.()
            removeHistoryListener?.()
        })
    },
})
