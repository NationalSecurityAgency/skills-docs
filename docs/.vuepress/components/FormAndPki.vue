<script setup>
import { computed, inject, onMounted, ref, watch } from 'vue'
import { onContentUpdated, useRoute, useRouter, withoutScrollRestoration } from 'vuepress/client'
import { useThemeData } from '@vuepress/theme-default/client'

const props = defineProps({
  sectionId: {
    type: String,
    required: true,
  },
  sectionTitle: {
    type: String,
    required: true,
  },
  pkiPath: {
    type: String,
    required: true,
  },
  formPath: {
    type: String,
    required: true,
  },
})
const themeData = useThemeData()
const route = useRoute()
const router = useRouter()
const authMode = inject('skilltree-auth-mode')
const helpOpen = ref(false)

const modes = computed(() => {
  const { installType, visibility } = themeData.value
  const items = [
    {
      mode: 'pki',
      label: 'PKI',
      path: props.pkiPath,
      enabled: visibility.pkiAuthInstall,
    },
    {
      mode: 'password',
      label: 'Password',
      path: props.formPath,
      enabled: visibility.passwordAuthInstall,
    },
  ]
  if (installType === 'form') items.reverse()
  return items.filter((item) => item.enabled)
})
const selectedMode = computed({
  get: () => authMode.value ?? modes.value[0]?.mode,
  set: (mode) => {
    authMode.value = mode
    const anchor = document.getElementById(route.hash.slice(1))
    const anchoredMode = anchor?.closest('[data-auth-mode]')?.dataset.authMode
    if (anchoredMode && anchoredMode !== mode) {
      // Clear links to a hidden panel so opening the same link again can select it.
      router.replace(withoutScrollRestoration({ path: route.path, query: route.query, hash: '' }))
    }
  },
})
const showSelector = computed(() => modes.value.length > 1)
const showInstallGuide = computed(() => themeData.value.visibility.showInstallGuide)
const panelId = (item) => `${props.sectionId}-${item.mode}`

let pendingAnchor
function selectLinkedMode() {
  if (!pendingAnchor) return

  const target = document.getElementById(pendingAnchor)
  const item = modes.value.find((item) => {
    const id = panelId(item)
    return id === pendingAnchor || (target && document.getElementById(id)?.contains(target))
  })
  if (item) {
    authMode.value = item.mode
    pendingAnchor = undefined
  }
}

if (showSelector.value) {
  // A link to a Markdown heading inside a panel may resolve after its async content loads.
  onContentUpdated(selectLinkedMode)
  onMounted(() => {
    watch(() => route.hash, (hash) => {
      pendingAnchor = hash.slice(1)
      selectLinkedMode()
    }, { immediate: true })
  })
}
</script>

<template>
  <div>
    <div v-if="showSelector" :id="`${sectionId}-mode-controls`" class="auth-mode-controls" data-pagefind-ignore>
      <div class="auth-mode-toolbar">
        <div class="auth-mode-selector" role="radiogroup" :aria-labelledby="`${sectionId}-mode-label`">
          <span :id="`${sectionId}-mode-label`" class="auth-mode-label">Authentication mode</span>
          <div class="auth-mode-options">
            <label v-for="item in modes" :key="item.mode" class="auth-mode-option">
              <input v-model="selectedMode" type="radio" :name="`${sectionId}-mode`"
                :value="item.mode" :aria-controls="panelId(item)" />
              <span>
                <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
                  <path d="m3 8 3 3 7-7" stroke="currentColor" stroke-width="1.75"
                    stroke-linecap="round" stroke-linejoin="round" />
                </svg>
                {{ item.label }}
              </span>
            </label>
          </div>
        </div>
        <button type="button" class="auth-mode-help-toggle" :aria-expanded="helpOpen"
          :aria-controls="`${sectionId}-mode-help`" @click="helpOpen = !helpOpen">
          Which mode do I use?
        </button>
      </div>
      <div v-show="helpOpen" :id="`${sectionId}-mode-help`" class="auth-mode-help">
        <p><strong>Password:</strong> Users sign in with a SkillTree account or through a configured identity provider.</p>
        <p><strong>PKI:</strong> Users authenticate with a client certificate.</p>
        <a v-if="showInstallGuide" :href="$withBase('/dashboard/install-guide/installModes.html')">Read the Installation Modes guide</a>
      </div>
    </div>

    <!-- Keep both enabled panels in the HTML so Pagefind can index them. -->
    <div v-for="item in modes" v-show="item.mode === selectedMode"
      :id="panelId(item)" :key="item.mode"
      :data-auth-mode="item.mode"
      :data-scroll-target="showSelector ? `${sectionId}-mode-controls` : undefined"
      :data-pagefind-title="`${sectionTitle} — ${item.label} Auth`">
      <Content :path="item.path" />
      <!-- An untitled anchor lets search distinguish panel content from the text after it. -->
      <span :id="`${panelId(item)}-search-end`" aria-hidden="true"></span>
    </div>
  </div>
</template>

<style scoped>
.auth-mode-controls {
  margin: 1rem 0;
}

.auth-mode-toolbar,
.auth-mode-selector {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem 0.75rem;
}

.auth-mode-toolbar {
  justify-content: flex-end;
}

.auth-mode-label {
  font-size: 0.875rem;
  font-weight: 600;
}

.auth-mode-options {
  display: inline-grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.25rem;
  padding: 0.1875rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 0.5rem;
  background: var(--vp-c-bg-soft);
}

.auth-mode-option {
  position: relative;
}

.auth-mode-option input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: pointer;
}

.auth-mode-option span {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.375rem;
  min-height: 2.25rem;
  padding-inline: 0.75rem;
  border-radius: 0.3125rem;
  color: var(--vp-c-text-2);
  font-size: 0.875rem;
  font-weight: 600;
  white-space: nowrap;
}

.auth-mode-option svg {
  width: 0.875rem;
  height: 0.875rem;
  visibility: hidden;
}

.auth-mode-option input:checked + span {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand);
}

.auth-mode-option input:checked + span svg {
  visibility: visible;
}

.auth-mode-option input:not(:checked):hover + span {
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
}

.auth-mode-option input:focus-visible + span,
.auth-mode-help-toggle:focus-visible {
  outline: 2px solid var(--vp-c-brand);
  outline-offset: 2px;
}

.auth-mode-help-toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 2rem;
  padding: 0 0.125rem 0 0;
  border: 0;
  background: transparent;
  color: var(--vp-c-brand);
  font-size: 0.875rem;
  text-decoration: underline;
  text-underline-offset: 0.15em;
  cursor: pointer;
}

.auth-mode-help-toggle::after {
  content: '';
  width: 0.4rem;
  height: 0.4rem;
  border-right: 1px solid;
  border-bottom: 1px solid;
  transform: translateY(-0.1rem) rotate(45deg);
}

.auth-mode-help-toggle[aria-expanded='true']::after {
  transform: translateY(0.1rem) rotate(225deg);
}

.auth-mode-help {
  margin-top: 0.5rem;
  padding: 0.75rem 1rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 0.5rem;
  background: var(--vp-c-bg-soft);
  font-size: 0.875rem;
}

.auth-mode-help p {
  margin: 0 0 0.25rem;
  line-height: 1.5;
}

@media (max-width: 640px) {
  .auth-mode-toolbar,
  .auth-mode-selector {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.25rem;
  }
}
</style>

