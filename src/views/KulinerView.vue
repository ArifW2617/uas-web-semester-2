<script setup>
const foods = [
  {
    name: 'Batagor Bandung',
    detail: 'Camilan favorit yang mudah ditemukan di banyak sudut kota, cocok dimakan hangat saat sore hari.',
  },
  {
    name: 'Seblak pedas',
    detail: 'Menu populer yang tumbuh dari budaya jajanan Bandung dan kini punya banyak variasi topping.',
  },
  {
    name: 'Surabi dan kopi lokal',
    detail: 'Perpaduan klasik untuk menikmati malam Bandung yang lebih santai di kedai-kedai kecil.',
  },
]

const photos = [
  { src: '/images/bandung/IMG_20240711_212554.jpg', alt: 'Kuliner khas Bandung' },
  { src: '/images/bandung/IMG_20240712_182126.jpg', alt: 'Suasana kuliner malam Bandung' },
]
</script>

<template>
  <section class="page">
    <div class="intro">
      <p class="eyebrow">Wisata rasa</p>
      <h2>Bandung juga terkenal lewat kuliner yang ramah di kantong.</h2>
      <p>
        Wisata Bandung belum lengkap tanpa mencicipi makanan lokal. Dari jajanan kaki lima
        sampai kafe modern, semuanya bisa disusun jadi rute makan yang menyenangkan.
      </p>
    </div>

    <div class="layout">
      <div class="card-list">
        <article v-for="food in foods" :key="food.name" class="card">
          <h3>{{ food.name }}</h3>
          <p>{{ food.detail }}</p>
        </article>
      </div>

      <div class="photo-grid">
        <img v-for="photo in photos" :key="photo.src" :src="photo.src" :alt="photo.alt" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.page {
  max-width: 1180px;
  margin: 0 auto;
}

.intro {
  margin-bottom: 24px;
}

.intro h2 {
  margin: 8px 0 12px;
  font-size: clamp(2rem, 4vw, 3rem);
}

.eyebrow {
  margin: 0;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #ea580c;
}

.intro p,
.card p {
  color: #4b5563;
  line-height: 1.75;
}

.layout {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 18px;
}

.card-list {
  display: grid;
  gap: 18px;
}

.card {
  padding: 22px;
  border: 1px solid rgba(249, 115, 22, 0.14);
  border-radius: 20px;
  background: #fff;
}

.card h3 {
  margin-top: 0;
}

.photo-grid {
  display: grid;
  gap: 16px;
}

.photo-grid img {
  width: 100%;
  min-height: 240px;
  object-fit: cover;
  border-radius: 20px;
  box-shadow: 0 16px 40px rgba(15, 23, 42, 0.12);
}

@media (max-width: 768px) {
  .layout {
    grid-template-columns: 1fr;
  }
}
</style>
