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
  grid-template-columns: minmax(0, 1fr);
  gap: 24px;
  padding-block: 24px;
}

@media (min-width: 768px) {
  .grid {
    grid-template-columns: 260px minmax(0, 1fr);
  }
}
</style>
