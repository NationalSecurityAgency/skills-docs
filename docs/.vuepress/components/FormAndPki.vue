<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { onContentUpdated, useRoute } from 'vuepress/client'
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

const tabItems = computed(() => {
  const { installType, visibility } = themeData.value
  const items = [
    {
      mode: 'pki',
      name: 'PKI Auth',
      path: props.pkiPath,
      helpUrl: '/dashboard/install-guide/installModes.html#pki-auth-mode',
      enabled: visibility.pkiAuthInstall,
    },
    {
      mode: 'password',
      name: 'Password Auth',
      path: props.formPath,
      helpUrl: '/dashboard/install-guide/installModes.html#password-auth-mode',
      enabled: visibility.passwordAuthInstall,
    },
  ]
  if (installType === 'form') items.reverse()
  return items.filter((item) => item.enabled)
})
const selectedMode = ref(tabItems.value[0]?.mode)
const showTabs = computed(() => tabItems.value.length > 1)
const currentSelected = computed(() => tabItems.value.find((item) => item.mode === selectedMode.value))
const panelId = (item) => `${props.sectionId}-${item.mode}`

let pendingAnchor
function selectLinkedTab() {
  if (!pendingAnchor) return

  const target = document.getElementById(pendingAnchor)
  const item = tabItems.value.find((item) => {
    const id = panelId(item)
    return id === pendingAnchor || (target && document.getElementById(id)?.contains(target))
  })
  if (item) {
    selectedMode.value = item.mode
    pendingAnchor = undefined
  }
}

if (showTabs.value) {
  // A link to a Markdown heading inside a panel may resolve after its async content loads.
  onContentUpdated(selectLinkedTab)
  onMounted(() => {
    watch(() => route.hash, (hash) => {
      pendingAnchor = hash.slice(1)
      selectLinkedTab()
    }, { immediate: true })
  })
}
</script>

<template>
  <div>
    <template v-if="showTabs">
      <ul class="tabs">
        <li v-for="tabItem in tabItems" :key="tabItem.mode">
          <button type="button" class="link-button"
            :class="{ active: tabItem.mode === selectedMode }"
            :aria-controls="panelId(tabItem)"
            :aria-pressed="tabItem.mode === selectedMode"
            @click="selectedMode = tabItem.mode">
            <b>{{ tabItem.name }}</b> Install
          </button>
        </li>
      </ul>
      <div style="text-align: right; margin-bottom: 0.2rem;">
        Visit to learn about this mode:
        <a :href="$withBase(currentSelected.helpUrl)" target="_blank"><b>{{ currentSelected.name }}</b> Install</a>
      </div>
    </template>

    <!-- Keep both enabled panels in the HTML so Pagefind can index them. -->
    <div v-for="tabItem in tabItems" v-show="tabItem.mode === selectedMode"
      :id="panelId(tabItem)" :key="tabItem.mode"
      :data-pagefind-title="`${sectionTitle} — ${tabItem.name}`">
      <Content :path="tabItem.path" />
    </div>
  </div>
</template>

<style scoped>
.tabs {
  list-style: none;
  margin: 2rem 0 0 0;
  padding: 0;
  display: flex;
  border-bottom: 1px solid #ccc;
}
.tabs li {
  margin-right: 20px;
}
.tabs button {
  padding-right: 10px;
  padding-left: 10px;
  padding-top: 5px;
}
.tabs button.active {
  border-top: 1px solid #bdbdbd;
  border-right: 1px solid #bdbdbd;
  border-left: 1px solid #bdbdbd;
  border-top-right-radius: 5px;
  border-top-left-radius: 5px;
  border-bottom: 1px solid #fff !important;
  margin-bottom: -1px;
}

.tabs button:hover {
  border-top: 1px solid #bdbdbd;
  border-right: 1px solid #bdbdbd;
  border-left: 1px solid #bdbdbd;
  border-top-right-radius: 5px;
  border-top-left-radius: 5px;
}

.link-button {
  background: none;
  border: none;
  padding: 0;
  font: inherit;
  cursor: pointer;
}

</style>

