<script setup>
import { RouterLink, RouterView } from 'vue-router'

const navigation = [
  { label: 'Beranda', to: '/' },
  { label: 'Destinasi', to: '/destinasi' },
  { label: 'Kuliner', to: '/kuliner' },
  { label: 'Budaya', to: '/budaya' },
]
</script>

<template>
  <div class="app-shell">
    <header class="navbar">
      <div>
        <p class="eyebrow">Wisata Cagar Budaya</p>
        <h1>Setu Babakan</h1>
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
      <!-- Gigi Balang Pattern Decoration -->
      <div class="gigi-balang"></div>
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
  background: linear-gradient(180deg, #f7fee7 0%, #fff 100%);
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
  padding: 20px 32px 28px;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(21, 128, 61, 0.12);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
}

.navbar h1 {
  margin: 4px 0 0;
  font-size: 1.65rem;
  font-weight: 850;
  color: #15803d;
  background: linear-gradient(135deg, #15803d, #d97706);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.eyebrow {
  margin: 0;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #d97706;
}

nav {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: flex-end;
}

nav a {
  padding: 10px 18px;
  border-radius: 999px;
  text-decoration: none;
  font-weight: 600;
  color: #4b5563;
  transition: all 0.2s ease;
}

nav a:hover {
  background: rgba(21, 128, 61, 0.05);
  color: #15803d;
}

nav a.router-link-active {
  color: #fff;
  background: linear-gradient(135deg, #15803d, #d97706);
  box-shadow: 0 4px 12px rgba(21, 128, 61, 0.2);
}

/* Gigi Balang Betawi Ornament */
.gigi-balang {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 8px;
  background-color: #d97706;
  clip-path: polygon(
    0% 0%, 2% 100%, 4% 0%, 6% 100%, 8% 0%, 10% 100%, 12% 0%, 14% 100%, 16% 0%, 18% 100%, 20% 0%, 22% 100%, 24% 0%, 26% 100%, 28% 0%, 30% 100%, 32% 0%, 34% 100%, 36% 0%, 38% 100%, 40% 0%, 42% 100%, 44% 0%, 46% 100%, 48% 0%, 50% 100%, 52% 0%, 54% 100%, 56% 0%, 58% 100%, 60% 0%, 62% 100%, 64% 0%, 66% 100%, 68% 0%, 70% 100%, 72% 0%, 74% 100%, 76% 0%, 78% 100%, 80% 0%, 82% 100%, 84% 0%, 86% 100%, 88% 0%, 90% 100%, 92% 0%, 94% 100%, 96% 0%, 98% 100%, 100% 0%
  );
}

.page-content {
  padding: 32px 32px 48px;
}

@media (max-width: 768px) {
  .navbar {
    align-items: flex-start;
    flex-direction: column;
    padding-bottom: 20px;
  }

  nav {
    justify-content: flex-start;
    width: 100%;
    margin-top: 10px;
  }

  .page-content {
    padding: 16px;
  }
}
</style>
