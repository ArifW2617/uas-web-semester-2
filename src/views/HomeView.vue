<script setup>
import { RouterLink } from 'vue-router'

const highlights = [
  {
    title: 'Kota sejuk dengan banyak cerita',
    text: 'Bandung punya kombinasi alam pegunungan, warisan kolonial, dan ruang kreatif yang mudah dinikmati dalam satu perjalanan.',
  },
  {
    title: 'Cocok untuk wisata singkat',
    text: 'Banyak titik wisata berada tidak jauh dari pusat kota sehingga perjalanan dua hingga tiga hari sudah terasa lengkap.',
  },
  {
    title: 'Kuliner yang mudah dicoba',
    text: 'Dari batagor sampai kopi lokal, wisata Bandung terasa lengkap karena pengalaman jalan-jalan dan makanannya saling melengkapi.',
  },
]

const gallery = [
  { src: '/images/bandung/IMG_20240711_210302.jpg', alt: 'Suasana Bandung pada sore hari' },
  { src: '/images/bandung/IMG_20240711_210403.jpg', alt: 'Potret suasana wisata Bandung' },
]
</script>

<template>
  <section class="hero">
    <div class="hero-copy">
      <p class="eyebrow">Pariwisata Bandung</p>
      <h2>Kota kreatif, sejuk, dan penuh tujuan wisata.</h2>
      <p class="lede">
        Halaman ini menampilkan gambaran singkat tentang Bandung sebagai destinasi liburan
        yang nyaman untuk keluarga, teman, maupun perjalanan singkat di akhir pekan.
      </p>
      <div class="hero-actions">
        <RouterLink class="button primary" to="/destinasi">Lihat Destinasi</RouterLink>
        <RouterLink class="button" to="/rencana">Baca Rencana Perjalanan</RouterLink>
      </div>
    </div>

    <figure class="hero-image">
      <img src="/images/bandung/IMG_20240711_210418.jpg" alt="Pemandangan wisata Bandung" />
    </figure>
  </section>

  <section class="grid">
    <article v-for="item in highlights" :key="item.title" class="card">
      <h3>{{ item.title }}</h3>
      <p>{{ item.text }}</p>
    </article>
  </section>

  <section class="feature">
    <div>
      <p class="eyebrow">Galeri singkat</p>
      <h3>Cuplikan suasana Bandung</h3>
      <p>
        Foto-foto di situs ini diambil dari folder aset lokal yang sudah dipindahkan ke
        direktori publik Vue agar bisa dipakai langsung pada halaman statis.
      </p>
    </div>

    <div class="gallery">
      <img v-for="photo in gallery" :key="photo.src" :src="photo.src" :alt="photo.alt" />
    </div>
  </section>
</template>

<style scoped>
.hero,
.feature {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
  align-items: center;
  max-width: 1180px;
  margin: 0 auto 28px;
}

.hero-copy h2,
.feature h3 {
  margin: 10px 0 12px;
  font-size: clamp(2rem, 4vw, 3.5rem);
  line-height: 1.08;
}

.feature h3 {
  font-size: clamp(1.6rem, 3vw, 2.3rem);
}

.lede,
.card p,
.feature p {
  color: #4b5563;
  line-height: 1.75;
}

.eyebrow {
  margin: 0;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #ea580c;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 24px;
}

.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 46px;
  padding: 0 18px;
  border: 1px solid rgba(249, 115, 22, 0.2);
  border-radius: 999px;
  text-decoration: none;
  color: #c2410c;
  background: #fff;
}

.button.primary {
  color: #fff;
  border: 0;
  background: linear-gradient(135deg, #f97316, #fb7185);
}

.hero-image,
.gallery img {
  overflow: hidden;
  border-radius: 24px;
  box-shadow: 0 20px 50px rgba(15, 23, 42, 0.12);
}

.hero-image img,
.gallery img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero-image img {
  min-height: 420px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
  max-width: 1180px;
  margin: 0 auto 28px;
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

.gallery {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.gallery img {
  min-height: 240px;
}

@media (max-width: 900px) {
  .hero,
  .feature,
  .grid {
    grid-template-columns: 1fr;
  }

  .hero-image img {
    min-height: 280px;
  }
}
</style>
