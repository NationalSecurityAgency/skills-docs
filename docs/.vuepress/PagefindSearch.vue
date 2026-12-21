<script>
import { h, onMounted, ref, watch } from 'vue'
import { withBase } from 'vuepress/client'
import { searchPagination } from './searchPagination.mjs'
import { smoothResultUpdates } from './smoothResultUpdates.mjs'

export default {
    setup() {
        const ready = ref(false)
        const modal = ref(null)
        watch(modal, async (element, _, onCleanup) => {
            if (!element) return

            onCleanup(smoothResultUpdates(element))
            await customElements.whenDefined('pagefind-modal')
            if (modal.value === element && element.isConnected) onCleanup(searchPagination(element))
        })

        onMounted(() => {
            ready.value = true
        })

        // The Pagefind web components manage their own DOM after VuePress hydrates.
        return () => ready.value ? h('div', { class: 'docs-search' }, [
            h('pagefind-config', {
                'base-url': withBase('/'),
                'bundle-path': withBase('/docs-search/'),
            }),
            h('pagefind-modal-trigger', { placeholder: 'Search docs' }),
            h('pagefind-modal', { ref: modal, 'reset-on-close': '' }),
        ]) : null
    },
}
</script>
