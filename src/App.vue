<script setup>
import { RouterLink, RouterView } from 'vue-router'

const navigation = [
  { label: 'Beranda', to: '/' },
  { label: 'Destinasi', to: '/destinasi' },
  { label: 'Kuliner', to: '/kuliner' },
  { label: 'Budaya', to: '/budaya' },
  { label: 'Rencana', to: '/rencana' },
]
</script>

<template>
  <div class="app-shell">
    <header class="navbar">
      <div>
        <p class="eyebrow">Explore Bandung</p>
        <h1>Pariwisata Bandung</h1>
      </div>

      <nav>
        <RouterLink
          v-for="item in navigation"
          :key="item.to"
          :to="item.to"
        >
          {{ item.label }}
        </RouterLink>
      </nav>
    </header>

    <main class="page-content">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
:global(*) {
  box-sizing: border-box;
}

:global(body) {
  margin: 0;
  font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  background: linear-gradient(180deg, #fff8ef 0%, #fff 100%);
  color: #1f2937;
}

:global(img) {
  display: block;
  max-width: 100%;
}

:global(a) {
  color: inherit;
}

.app-shell {
  min-height: 100vh;
}

.navbar {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  justify-content: space-between;
  gap: 24px;
  align-items: center;
  padding: 20px 32px;
  background: rgba(255, 255, 255, 0.88);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(249, 115, 22, 0.12);
}

.navbar h1 {
  margin: 4px 0 0;
  font-size: 1.5rem;
}

.eyebrow {
  margin: 0;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #ea580c;
}

nav {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: flex-end;
}

nav a {
  padding: 10px 14px;
  border-radius: 999px;
  text-decoration: none;
  color: #4b5563;
}

nav a.router-link-active {
  color: #fff;
  background: linear-gradient(135deg, #f97316, #fb7185);
}

.page-content {
  padding: 24px 32px 48px;
}

@media (max-width: 768px) {
  .navbar {
    align-items: flex-start;
    flex-direction: column;
  }

  .page-content {
    padding: 16px;
  }
}
</style>
