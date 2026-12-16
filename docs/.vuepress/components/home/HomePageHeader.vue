<script setup>
import { VPImage } from '@vuepress/theme-default/client'

const logo = {
  light: '/img/skilltree_logo.svg',
  dark: '/img/skilltree_logo_dark_mode.svg',
  alt: 'SkillTree',
  width: 716,
  height: 384,
}
</script>

<template>
  <header class="st-home-hero">
    <VPImage :image="logo" class="st-home-logo" />
    <h1>A micro-learning gamification platform</h1>
    <a :href="$withBase('/overview/')" class="st-home-button">Read Docs</a>
  </header>
</template>

<style scoped>
.st-home-hero {
  padding-block: clamp(2rem, 5vw, 4rem) clamp(2rem, 4vw, 3rem);
  text-align: center;
}

.st-home-hero :deep(.st-home-logo) {
  width: min(100%, 26rem);
  height: auto;
  margin: 0 auto;
}

.st-home-hero h1 {
  margin: 1.25rem 0 1.5rem;
  color: var(--vp-c-text-2);
  font-size: clamp(1.35rem, 3vw, 1.8rem);
  font-weight: 500;
  line-height: 1.3;
}
</style>
