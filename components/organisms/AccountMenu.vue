<script setup lang="ts">
const auth = useAuthStore()
const ui = useUiStore()
const { logout } = useAuth()

const LINKS = [
  { label: 'Profilim', to: '/hesabim' },
  { label: 'Siparişlerim', to: '/hesabim/siparisler' },
  { label: 'Adreslerim', to: '/hesabim/adresler' },
  { label: 'Favorilerim', to: '/hesabim/favoriler' },
  { label: 'Yorumlarım', to: '/hesabim/yorumlar' },
  { label: 'Gratis Kart', to: '/hesabim/gratis-kart' },
]

async function onLogout() {
  // Önce hesap sayfasından çıkılır; yoksa sayfa, kullanıcı bilgisi silinmişken bir an ekranda kalır.
  await navigateTo('/')
  await logout().then(() => ui.showToast('Çıkış yapıldı.'), () => ui.showToast('Çıkış yapılamadı.', 'error'))
}
</script>

<template>
  <nav class="menu" aria-label="Hesabım">
    <p>Merhaba, <strong>{{ auth.user?.firstName || 'Üye' }}</strong></p>
    <NuxtLink v-for="link in LINKS" :key="link.to" :to="link.to">{{ link.label }}</NuxtLink>
    <button type="button" @click="onLogout">Çıkış yap</button>
  </nav>
</template>

<style scoped>
.menu {
  display: flex;
  gap: 4px;
  overflow-x: auto;
}

p {
  display: none;
  margin: 0 0 8px;
  padding-inline: 12px;
}

a,
button {
  flex: none;
  padding: 10px 12px;
  border: 0;
  border-radius: var(--radius-sm);
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}

a:hover,
button:hover,
.router-link-exact-active {
  background: var(--color-primary-soft);
}

.router-link-exact-active {
  color: var(--color-primary);
  font-weight: 700;
}

@media (min-width: 768px) {
  .menu {
    flex-direction: column;
  }

  p {
    display: block;
  }
}
</style>
