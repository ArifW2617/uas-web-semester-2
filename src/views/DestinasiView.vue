<script setup>
import { onMounted } from 'vue'

const spots = [
  {
    id: 'zona-a',
    name: 'Museum Betawi & Rumah Adat',
    shortDesc: 'Pusat pembelajaran sejarah, pakaian adat, dan replika rumah Bapang/Kebaya.',
    detail: 'Pengunjung dapat melihat keindahan arsitektur Rumah Kebaya dengan ukiran kayu khasnya, mengunjungi museum yang memamerkan koleksi budaya Betawi kuno, batik Betawi, perabotan rumah tangga antik, serta galeri seni pertunjukan.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Museum_Betawi.jpg/960px-Museum_Betawi.jpg'
  },
  {
    id: 'danau-setu',
    name: 'Danau Setu Babakan',
    shortDesc: 'Area danau alami yang luas dengan beragam aktivitas rekreasi air.',
    detail: 'Danau seluas 32 hektar ini menjadi pusat kesegaran alam di Setu Babakan. Anda bisa menyewa perahu bebek-bebekan, perahu naga, memancing ikan bersama warga lokal, atau sekadar duduk santai di tepian menikmati angin sore.',
    image: 'https://asset.kompas.com/crops/KdgGn8QebEYCWwXq7FF6h2Kh3Xc=/0x0:0x0/1200x800/data/photo/2023/12/31/6590d4efcb089.jpg'
  },
  {
    id: 'zona-e',
    name: 'Kampung Kuliner & Pemancingan',
    shortDesc: 'Pusat wisata kuliner Betawi dan pemancingan keluarga.',
    detail: 'Zona yang berbatasan langsung dengan area danau selatan ini didesain khusus sebagai tempat memanjakan lidah. Berjajar penjual makanan khas Betawi, serta area pemancingan luas untuk bersantai bersama keluarga.',
    image: 'https://skycitytrans.com/wp-content/uploads/2024/06/Kuliner-Di-Situ-Babakan.webp'
  },
  {
    id: 'zona-c',
    name: 'Pulau Replika Cagar Budaya',
    shortDesc: 'Pulau buatan di tengah danau yang menggambarkan perkampungan Betawi.',
    detail: 'Zona C dikembangkan di sebuah pulau buatan di tengah danau, menampilkan replika perkampungan Betawi zaman dahulu lengkap dengan pepohonan buah langka khas Betawi (kecapi, gandaria, buni) dan arsitektur kuno.',
    image: 'https://img.bisik.id/articles/kampung-ismail-marzuki-buka-menyajikan-budaya-betawi-asli-1777551488822.webp'
  },
]

onMounted(() => {
  // jQuery Accordion & Dynamic Image Switcher
  $('.destinasi-detail').hide()
  
  $('.destinasi-card-header').on('click', function() {
    const $detail = $(this).next('.destinasi-detail')
    const $arrow = $(this).find('.accordion-arrow')
    const imageUrl = $(this).attr('data-image')
    
    // Toggle current item
    $detail.slideDown(350)
    $arrow.addClass('rotate')
    
    // Update image inside photo-grid with jQuery transition
    if (imageUrl) {
      $('.destinasi-photo').stop(true, true).fadeOut(250, function() {
        $(this).attr('src', imageUrl).fadeIn(300)
      })
    }
    
    // Close others
    $('.destinasi-detail').not($detail).slideUp(350)
    $('.accordion-arrow').not($arrow).removeClass('rotate')
  })

  // Open the first accordion item by default
  $('.destinasi-card-header').first().click()
})
</script>

<template>
  <section class="page">
    <div class="intro">
      <p class="eyebrow">Destinasi & Zona Wisata</p>
      <h2>Eksplorasi Keindahan Setiap Sudut Setu Babakan</h2>
      <p>
        Kawasan ini terbagi menjadi beberapa zona yang masing-masing menawarkan pengalaman unik, 
        mulai dari edukasi budaya, kuliner tepi danau, hingga keindahan alam yang asri.
      </p>
    </div>

    <div class="content">
      <div class="accordion-container">
        <article v-for="spot in spots" :key="spot.id" class="accordion-card">
          <div class="destinasi-card-header" :data-image="spot.image">
            <div>
              <h3>{{ spot.name }}</h3>
              <p class="short-desc">{{ spot.shortDesc }}</p>
            </div>
            <span class="accordion-arrow">&#9662;</span>
          </div>
          <div class="destinasi-detail">
            <p class="full-desc">{{ spot.detail }}</p>
          </div>
        </article>
      </div>

      <div class="photo-grid">
        <img class="destinasi-photo" :src="spots[0].image" alt="Destinasi Setu Babakan" />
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
  margin-bottom: 32px;
}

.intro h2 {
  margin: 8px 0 12px;
  font-size: clamp(2rem, 3.5vw, 3rem);
  font-weight: 850;
  color: #1f2937;
}

.eyrow {
  margin: 0;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #d97706;
}

.intro p {
  color: #4b5563;
  line-height: 1.75;
  font-size: 1.05rem;
}

.content {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 28px;
  align-items: start;
}

.accordion-container {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.accordion-card {
  border: 1px solid rgba(21, 128, 61, 0.12);
  border-radius: 20px;
  background: #fff;
  overflow: hidden;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.02);
}

.destinasi-card-header {
  padding: 24px;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  transition: background 0.2s ease;
  user-select: none;
}

.destinasi-card-header:hover {
  background: rgba(21, 128, 61, 0.02);
}

.destinasi-card-header h3 {
  margin: 0 0 6px;
  font-size: 1.25rem;
  color: #15803d;
}

.short-desc {
  margin: 0;
  color: #6b7280;
  font-size: 0.9rem;
}

.accordion-arrow {
  font-size: 1.4rem;
  color: #15803d;
  transition: transform 0.3s ease;
}

.accordion-arrow.rotate {
  transform: rotate(180deg);
}

.destinasi-detail {
  border-top: 1px dashed rgba(21, 128, 61, 0.1);
  padding: 24px;
  background: #fcfdfa;
}

.full-desc {
  margin: 0;
  color: #4b5563;
  line-height: 1.75;
  font-size: 0.95rem;
}

.photo-grid {
  position: sticky;
  top: 100px;
  display: grid;
  gap: 20px;
}

.photo-grid img {
  width: 100%;
  height: 480px;
  object-fit: cover;
  border-radius: 20px;
  box-shadow: 0 12px 24px rgba(0,0,0,0.08);
  border: 4px solid #fff;
  outline: 1px solid rgba(21, 128, 61, 0.08);
}

@media (max-width: 900px) {
  .content {
    grid-template-columns: 1fr;
  }

  .photo-grid {
    position: relative;
    top: 0;
  }

  .photo-grid img {
    height: 320px;
  }
}
</style>
