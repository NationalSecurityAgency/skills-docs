import { logger } from 'vuepress/utils'

export const pagefindPlugin = (isSearchable) => ({
    name: 'skilltree-pagefind',

    onInitialized(app) {
        if (app.env.isDev) return

        const bundle = `${app.options.base}pagefind/`
        app.options.head.push(
            ['link', { rel: 'stylesheet', href: `${bundle}pagefind-component-ui.css` }],
            ['script', { type: 'module', src: `${bundle}pagefind-component-ui.js` }],
        )
    },

    async onGenerated(app) {
        const pagefind = await import('pagefind')
        const pages = app.pages.filter((page) => page.filePath && isSearchable(page))

        try {
            const { index, errors } = await pagefind.createIndex({ rootSelector: '.vp-doc' })
            if (!index || errors.length) throw new Error(`Pagefind: ${errors.join('\n')}`)

            // Index the selected VuePress routes, including rendered fragments on their parent pages.
            const indexed = await index.addDirectory({
                path: app.dir.dest(),
                glob: `{${pages.map((page) => page.htmlFilePathRelative).join(',')}}`,
            })
            if (indexed.errors.length) throw new Error(`Pagefind: ${indexed.errors.join('\n')}`)
            if (indexed.page_count !== pages.length) {
                throw new Error(`Pagefind indexed ${indexed.page_count} of ${pages.length} selected pages`)
            }

            const written = await index.writeFiles({ outputPath: app.dir.dest('pagefind') })
            if (written.errors.length) throw new Error(`Pagefind: ${written.errors.join('\n')}`)
            logger.success(`Pagefind indexed ${indexed.page_count} documentation pages`)
        } finally {
            await pagefind.close()
        }
    },
})
