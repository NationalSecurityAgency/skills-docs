<script>
import { h, onMounted, ref } from 'vue'
import { withBase } from 'vuepress/client'

export default {
    setup() {
        const ready = ref(false)
        onMounted(() => {
            ready.value = true
        })

        // The Pagefind web components manage their own DOM after VuePress hydrates.
        return () => ready.value ? h('div', { class: 'docs-search' }, [
            h('pagefind-config', { 'base-url': withBase('/') }),
            h('pagefind-modal-trigger', { placeholder: 'Search docs' }),
            h('pagefind-modal', { 'reset-on-close': '' }),
        ]) : null
    },
}
</script>
