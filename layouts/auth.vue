<template>
  <div class="layout">
    <NuxtLink to="/" aria-label="Ana sayfa">
      <BrandLogo />
    </NuxtLink>
    <main class="card">
      <slot />
    </main>
    <AppFooter />
  </div>
</template>

<style scoped>
.layout {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  min-height: 100vh;
  padding-top: 32px;
  background: var(--color-primary-soft);
}

.card {
  width: min(440px, calc(100% - 2 * var(--gutter)));
  padding: 24px;
  border-radius: var(--radius-md);
  background: var(--color-surface);
}

.layout > :last-child {
  width: 100%;
  margin-top: auto;
}
</style>
