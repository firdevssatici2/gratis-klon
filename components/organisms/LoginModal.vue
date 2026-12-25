<script setup lang="ts">
const ui = useUiStore()

async function onSuccess() {
  const target = ui.loginTarget
  ui.closeOverlays()
  if (target) await navigateTo(target)
}
</script>

<template>
  <OverlayPanel v-model:open="ui.loginOpen" title="Giriş yap">
    <div class="content">
      <p>Devam etmek için hesabına giriş yap.</p>
      <LoginForm @success="onSuccess" />
    </div>
  </OverlayPanel>
</template>

<style scoped>
.content {
  width: min(400px, 100%);
  margin-inline: auto;
  padding-block: 16px;
}
</style>
