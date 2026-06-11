<script setup>
import { RouterLink } from 'vue-router'
import { onMounted } from 'vue'

const highlights = [
  {
    title: 'Cagar Budaya Betawi',
    text: 'Melestarikan seni pertunjukan, arsitektur rumah adat, dan adat istiadat khas Betawi asli di tengah modernitas kota Jakarta.',
  },
  {
    title: 'Wisata Alam & Danau',
    text: 'Menawarkan ketenangan area danau (setu) seluas 32 hektar dengan dikelilingi pepohonan rindang khas Betawi yang menyejukkan.',
  },
  {
    title: 'Kuliner Legendaris',
    text: 'Menikmati langsung hidangan autentik mulai dari Kerak Telor, Bir Pletok, hingga Selendang Mayang di satu area cagar budaya.',
  },
]

const slides = [
  {
    src: 'https://www.iwarebatik.org/wp-content/uploads/2019/09/Rumah-Betawi-Kebaya.jpg',
    alt: 'Rumah Adat Betawi Setu Babakan',
    title: 'Kehangatan Arsitektur Klasik',
    desc: 'Rumah Kebaya dengan ukiran kayu khas dan ornamen gigi balang yang sarat makna filosofis.'
  },
  {
    src: 'https://asset.kompas.com/crops/KdgGn8QebEYCWwXq7FF6h2Kh3Xc=/0x0:0x0/1200x800/data/photo/2023/12/31/6590d4efcb089.jpg',
    alt: 'Danau Setu Babakan',
    title: 'Kesejukan Wisata Air',
    desc: 'Pesona danau yang tenang, menjadi tempat favorit untuk bersantai keluarga dan berolahraga.'
  },
  {
    src: 'https://negerikami.id/wp-content/uploads/2026/02/Tari-Sirih-Kuning.jpg',
    alt: 'Seni Tari Betawi',
    title: 'Warna-Warni Budaya Nusantara',
    desc: 'Pertunjukan tari tradisional seperti Tari Sirih Kuning dan lantunan musik Gambang Kromong.'
  }
]

onMounted(() => {
  // jQuery Carousel logic
  let currentIndex = 0
  const $slides = $('.carousel-slide')
  const totalSlides = $slides.length

  function showSlide(index) {
    $slides.stop(true, true).fadeOut(600)
    $slides.eq(index).stop(true, true).fadeIn(600)
  }

  $('.next-btn').on('click', () => {
    currentIndex = (currentIndex + 1) % totalSlides
    showSlide(currentIndex)
  })

  $('.prev-btn').on('click', () => {
    currentIndex = (currentIndex - 1 + totalSlides) % totalSlides
    showSlide(currentIndex)
  })

  // Autoplay
  let slideInterval = setInterval(() => {
    currentIndex = (currentIndex + 1) % totalSlides
    showSlide(currentIndex)
  }, 5000)

  $('.carousel-container').hover(
    () => clearInterval(slideInterval),
    () => {
      slideInterval = setInterval(() => {
        currentIndex = (currentIndex + 1) % totalSlides
        showSlide(currentIndex)
      }, 5000)
    }
  )
})
</script>

<template>
  <section class="hero">
    <div class="hero-copy">
      <p class="eyebrow">Perkampungan Budaya Betawi</p>
      <h2>Temukan Harmoni Budaya di Setu Babakan.</h2>
      <p class="lede">
        Sebuah kawasan cagar budaya yang didirikan untuk melestarikan warisan leluhur masyarakat Betawi, 
        mulai dari arsitektur rumah adat, kuliner lezat, hingga kesenian tradisional yang bernilai tinggi.
      </p>
      <div class="hero-actions">
        <RouterLink class="button primary" to="/destinasi">Jelajahi Destinasi</RouterLink>
      </div>
    </div>

    <!-- Interactive jQuery Carousel -->
    <div class="carousel-container">
      <div 
        v-for="(slide, index) in slides" 
        :key="index" 
        class="carousel-slide"
        :style="{ display: index === 0 ? 'block' : 'none' }"
      >
        <img :src="slide.src" :alt="slide.alt" />
        <div class="carousel-caption">
          <h4>{{ slide.title }}</h4>
          <p>{{ slide.desc }}</p>
        </div>
      </div>
      <button class="carousel-btn prev-btn" aria-label="Sebelumnya">&#10094;</button>
      <button class="carousel-btn next-btn" aria-label="Berikutnya">&#10095;</button>
    </div>
  </section>

  <section class="grid">
    <article v-for="item in highlights" :key="item.title" class="card">
      <div class="card-icon"></div>
      <h3>{{ item.title }}</h3>
      <p>{{ item.text }}</p>
    </article>
  </section>

  <section class="info-section">
    <div class="info-content">
      <p class="eyebrow">Pengalaman Tak Terlupakan</p>
      <h3>Kunjungan Edukasi & Rekreasi</h3>
      <p>
        Terletak di Jagakarsa, Jakarta Selatan, Setu Babakan menyambut setiap pengunjung yang ingin 
        mengetahui lebih dalam tentang identitas asli warga Jakarta. Dari belajar membatik, melihat pertunjukan 
        musik khas, hingga menikmati kesejukan hembusan angin danau yang teduh.
      </p>
    </div>
  </section>
</template>

<style scoped>
.hero {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 32px;
  align-items: center;
  max-width: 1180px;
  margin: 0 auto 40px;
}

.hero-copy h2 {
  margin: 10px 0 16px;
  font-size: clamp(2rem, 3.5vw, 3rem);
  line-height: 1.15;
  color: #1f2937;
  font-weight: 850;
}

.lede {
  color: #4b5563;
  line-height: 1.8;
  font-size: 1.05rem;
}

.eyebrow {
  margin: 0;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #d97706;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 28px;
}

.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  padding: 0 24px;
  border: 1px solid rgba(21, 128, 61, 0.2);
  border-radius: 999px;
  text-decoration: none;
  font-weight: 600;
  color: #15803d;
  background: #fff;
  transition: all 0.2s ease;
}

.button:hover {
  background: rgba(21, 128, 61, 0.04);
  transform: translateY(-1px);
}

.button.primary {
  color: #fff;
  border: 0;
  background: linear-gradient(135deg, #15803d, #d97706);
  box-shadow: 0 4px 12px rgba(21, 128, 61, 0.15);
}

.button.primary:hover {
  box-shadow: 0 6px 16px rgba(21, 128, 61, 0.25);
}

/* jQuery Carousel Styling */
.carousel-container {
  position: relative;
  width: 100%;
  height: 420px;
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.12);
  border: 4px solid #fff;
  outline: 1px solid rgba(21, 128, 61, 0.1);
}

.carousel-slide {
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
}

.carousel-slide img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.carousel-caption {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.85) 100%);
  color: #fff;
  padding: 30px 24px 20px;
}

.carousel-caption h4 {
  margin: 0 0 6px;
  font-size: 1.25rem;
  font-weight: 700;
}

.carousel-caption p {
  margin: 0;
  font-size: 0.9rem;
  color: #e5e7eb;
}

.carousel-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(4px);
  color: #fff;
  border: 0;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  cursor: pointer;
  font-size: 1.2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  z-index: 2;
}

.carousel-btn:hover {
  background: rgba(255, 255, 255, 0.8);
  color: #1f2937;
}

.prev-btn {
  left: 16px;
}

.next-btn {
  right: 16px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
  max-width: 1180px;
  margin: 0 auto 40px;
}

.card {
  padding: 26px;
  border: 1px solid rgba(21, 128, 61, 0.12);
  border-radius: 20px;
  background: #fff;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.02);
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 20px -4px rgba(21, 128, 61, 0.08);
  border-color: rgba(21, 128, 61, 0.3);
}

.card h3 {
  margin: 0 0 10px;
  color: #15803d;
  font-size: 1.2rem;
}

.card p {
  margin: 0;
  color: #4b5563;
  line-height: 1.65;
  font-size: 0.95rem;
}

.info-section {
  max-width: 1180px;
  margin: 0 auto;
  background: linear-gradient(135deg, #15803d, #166534);
  padding: 40px;
  border-radius: 24px;
  color: #fff;
  position: relative;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(21, 128, 61, 0.15);
}

.info-section::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -20%;
  width: 400px;
  height: 400px;
  background: rgba(217, 119, 6, 0.15);
  border-radius: 50%;
  pointer-events: none;
}

.info-content {
  max-width: 680px;
}

.info-content h3 {
  margin: 8px 0 12px;
  font-size: 1.85rem;
  font-weight: 800;
}

.info-content p {
  color: #dcfce7;
  line-height: 1.75;
  margin: 0;
}

.info-content .eyebrow {
  color: #f59e0b;
}

@media (max-width: 900px) {
  .hero {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  .carousel-container {
    height: 320px;
  }

  .grid {
    grid-template-columns: 1fr;
  }
}
</style>
