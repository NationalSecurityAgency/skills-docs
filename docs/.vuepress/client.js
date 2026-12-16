import { onMounted, onUnmounted } from 'vue'
import { defineClientConfig, useRouter } from 'vuepress/client'

const scrollKeys = new Set(['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '])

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

        const heading = document.getElementById(headingId)
        if (!heading || !article.contains(heading)) return

        const margin = parseFloat(getComputedStyle(heading).scrollMarginTop) || 0
        const distance = heading.getBoundingClientRect().top - margin
        const page = document.scrollingElement
        const destination = Math.max(0, Math.min(window.scrollY + distance, page.scrollHeight - page.clientHeight))
        if (Math.abs(destination - window.scrollY) > 1) {
            heading.scrollIntoView({ block: 'start', behavior: 'instant' })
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
    setup() {
        const router = useRouter()
        let stopFollowing
        let removeRouteHook
        let removeHistoryListener
        let historyTarget

        function follow(hash) {
            stopFollowing?.()
            // Vue Router has already decoded the fragment.
            stopFollowing = hash ? followHeading(hash.slice(1)) : undefined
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

            // VuePress can restore a saved reading position on a reload or history traversal.
            const navigation = performance.getEntriesByType('navigation')[0]
            if (navigation?.type !== 'reload' && navigation?.type !== 'back_forward') {
                follow(router.currentRoute.value.hash)
            }
        })

        onUnmounted(() => {
            stopFollowing?.()
            removeRouteHook?.()
            removeHistoryListener?.()
        })
    },
})
