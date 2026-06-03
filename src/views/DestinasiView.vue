<script setup>
const spots = [
  {
    name: 'Tangkuban Parahu',
    detail: 'Ikon wisata pegunungan dengan panorama kawah yang dramatis dan udara yang lebih dingin dari pusat kota.',
  },
  {
    name: 'Kawah Putih',
    detail: 'Meski sedikit di luar pusat kota, tempat ini sering masuk itinerary wisata Bandung karena warna airnya yang unik.',
  },
  {
    name: 'Jalan Braga',
    detail: 'Rute santai untuk menikmati arsitektur lama, kafe, dan aktivitas jalan kaki di pusat kota Bandung.',
  },
]

const photos = [
  { src: '/images/bandung/IMG_20240711_210431.jpg', alt: 'Destinasi wisata alam Bandung' },
  { src: '/images/bandung/IMG_20240711_212424.jpg', alt: 'Suasana wisata kota Bandung' },
]
</script>

<template>
  <section class="page">
    <div class="intro">
      <p class="eyebrow">Destinasi unggulan</p>
      <h2>Tempat wisata Bandung yang paling mudah dinikmati.</h2>
      <p>
        Halaman ini merangkum beberapa tujuan yang cocok untuk perjalanan pendek, mulai dari
        alam pegunungan sampai area kota yang penuh bangunan bersejarah.
      </p>
    </div>

    <div class="content">
      <article v-for="spot in spots" :key="spot.name" class="card">
        <h3>{{ spot.name }}</h3>
        <p>{{ spot.detail }}</p>
      </article>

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

.content {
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
  .photo-grid {
    grid-template-columns: 1fr;
  }
}
</style>
