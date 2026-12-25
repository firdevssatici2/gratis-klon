<script setup lang="ts">
const route = useRoute()
const ui = useUiStore()
watch(() => route.fullPath, () => ui.closeOverlays())
</script>

<template>
  <div>
    <NuxtLoadingIndicator color="#ffe600" />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
    <MiniCart />
    <QuickPreview />
    <LoginModal />
    <ToastStack />
  </div>
</template>
