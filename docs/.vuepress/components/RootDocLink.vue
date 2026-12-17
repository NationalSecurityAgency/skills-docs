<script setup>
import { useThemeData } from '@vuepress/theme-default/client'

defineProps({
  to: {
    type: String,
    required: true,
  },
})

const themeData = useThemeData()
</script>

<template>
  <RouterLink v-if="themeData.visibility.showDocsForRootRole" :to="to"><slot /></RouterLink>
  <span v-else><slot /></span>
</template>
