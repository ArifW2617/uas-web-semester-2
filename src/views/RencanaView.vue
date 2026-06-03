<script setup>
const itinerary = [
  'Hari 1: jelajah Braga, Alun-Alun, dan makan malam kuliner lokal di pusat kota.',
  'Hari 2: naik ke kawasan pegunungan untuk menikmati udara sejuk dan panorama alam.',
  'Hari 3: kunjungi ruang budaya atau pusat oleh-oleh sebelum pulang.',
]

const tips = [
  'Berangkat pagi agar perjalanan ke area wisata pegunungan lebih nyaman.',
  'Gunakan sepatu yang enak dipakai jalan kaki karena beberapa area paling seru dijelajahi dengan berjalan santai.',
  'Sediakan waktu ekstra untuk macet sore hari di akhir pekan.',
]
</script>

<template>
  <section class="page">
    <div class="intro">
      <p class="eyebrow">Rencana perjalanan</p>
      <h2>Contoh itinerary singkat untuk wisata Bandung.</h2>
      <p>
        Halaman ini bisa dipakai sebagai panduan sederhana bagi pengunjung yang baru pertama
        kali datang ke Bandung dan ingin menyusun perjalanan secara efisien.
      </p>
    </div>

    <div class="layout">
      <article class="card">
        <h3>Rangkaian aktivitas</h3>
        <ul>
          <li v-for="item in itinerary" :key="item">{{ item }}</li>
        </ul>
      </article>

      <article class="card">
        <h3>Tips praktis</h3>
        <ul>
          <li v-for="tip in tips" :key="tip">{{ tip }}</li>
        </ul>
      </article>
    </div>

    <figure class="banner">
      <img src="/images/bandung/IMG_20240712_182126.jpg" alt="Rencana wisata Bandung" />
    </figure>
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
.card li {
  color: #4b5563;
  line-height: 1.75;
}

.layout {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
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

.card ul {
  margin: 0;
  padding-left: 20px;
}

.card li + li {
  margin-top: 12px;
}

.banner {
  overflow: hidden;
  margin: 0;
  border-radius: 24px;
  box-shadow: 0 20px 50px rgba(15, 23, 42, 0.12);
}

.banner img {
  width: 100%;
  min-height: 360px;
  object-fit: cover;
}

@media (max-width: 768px) {
  .layout {
    grid-template-columns: 1fr;
  }
}
</style>
