<template>
  <div>
    <header class="header">
      <div class="container bar">
        <NuxtLink to="/" aria-label="Ana sayfa">
          <BrandLogo />
        </NuxtLink>
        <slot name="steps" />
      </div>
    </header>
    <main class="container grid">
      <div>
        <slot />
      </div>
      <aside>
        <slot name="summary" />
      </aside>
    </main>
    <AppFooter />
  </div>
</template>

<style scoped>
.header {
  padding-block: 16px;
  background: var(--color-primary);
  color: var(--color-surface);
}

.bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 24px;
  padding-block: 24px;
}

@media (min-width: 1024px) {
  .grid {
    grid-template-columns: minmax(0, 1fr) 360px;
  }
}
</style>
