<script setup>
const stories = [
  {
    name: 'Saung Angklung Udjo',
    detail: 'Tempat terbaik untuk melihat pertunjukan angklung, belajar alat musik tradisional, dan merasakan atmosfer budaya Sunda.',
  },
  {
    name: 'Bangunan heritage di pusat kota',
    detail: 'Bandung menyimpan jejak sejarah lewat bangunan tua, taman kota, dan koridor jalan yang masih nyaman untuk dijelajahi.',
  },
  {
    name: 'Komunitas kreatif',
    detail: 'Pameran, pasar kreatif, dan acara seni membuat Bandung terasa hidup bahkan di luar musim liburan.',
  },
]

const photos = [
  { src: '/images/bandung/IMG_20240712_183552.jpg', alt: 'Aktivitas budaya Bandung' },
  { src: '/images/bandung/IMG_20240711_210403.jpg', alt: 'Bangunan dan suasana kota Bandung' },
]
</script>

<template>
  <section class="page">
    <div class="intro">
      <p class="eyebrow">Budaya dan kota</p>
      <h2>Bandung bukan hanya soal wisata alam, tetapi juga pengalaman budaya.</h2>
      <p>
        Di halaman ini, Bandung digambarkan sebagai kota yang punya ritme seni, sejarah,
        dan kehidupan urban yang saling melengkapi.
      </p>
    </div>

    <div class="layout">
      <article v-for="story in stories" :key="story.name" class="card">
        <h3>{{ story.name }}</h3>
        <p>{{ story.detail }}</p>
      </article>
    </div>

    <div class="photo-grid">
      <img v-for="photo in photos" :key="photo.src" :src="photo.src" :alt="photo.alt" />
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
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
  margin-bottom: 18px;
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
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.photo-grid img {
  width: 100%;
  min-height: 260px;
  object-fit: cover;
  border-radius: 20px;
  box-shadow: 0 16px 40px rgba(15, 23, 42, 0.12);
}

@media (max-width: 768px) {
  .layout,
  .photo-grid {
    grid-template-columns: 1fr;
  }
}
</style>
