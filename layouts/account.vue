<template>
  <div>
    <AppHeader />
    <div class="container grid">
      <aside>
        <slot name="menu" />
      </aside>
      <main>
        <slot />
      </main>
    </div>
    <AppFooter />
  </div>
</template>

<style scoped>
.grid {
  display: grid;
  gap: 24px;
  padding-block: 24px;
}

@media (min-width: 768px) {
  .grid {
    grid-template-columns: 260px 1fr;
  }
}
</style>
