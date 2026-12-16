<template>
  <section class="st-info-cards" aria-label="SkillTree benefits">
    <article class="st-info-card">
      <h2>User Engagement</h2>
      <p>Help users learn new skills quickly and retain what they learn through continued engagement.</p>
    </article>
    <article class="st-info-card">
      <h2>Gamification</h2>
      <p>Take the guesswork out of building and maintaining gamified training.</p>
    </article>
    <article class="st-info-card">
      <h2>Reduced Cost</h2>
      <p>Reduce training sessions and support costs while helping users become local experts.</p>
    </article>
  </section>
</template>

<style scoped>
.st-info-cards {
  display: grid;
  gap: 1rem;
}

@media (min-width: 52rem) {
  .st-info-cards {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.st-info-card {
  padding: 1.25rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}

.st-info-card h2 {
  margin: 0;
  padding: 0;
  border: 0;
  font-size: 1.15rem;
  line-height: 1.4;
}

.st-info-card p {
  margin: 0.5rem 0 0;
  color: var(--vp-c-text-2);
  line-height: 1.6;
}
</style>
