<script setup>
import { onMounted } from 'vue'

const foods = [
  {
    name: 'Kerak Telor',
    category: 'makanan',
    detail: 'Omelet khas Betawi dari ketan, telur bebek/ayam, disajikan dengan serundeng gurih kelapa parut sangrai dan bawang goreng.',
    image: 'https://indonesiakaya.com/wp-content/uploads/2023/04/kt_Artboard_7.jpg'
  },
  {
    name: 'Bir Pletok',
    category: 'minuman',
    detail: 'Minuman herbal hangat berkhasiat tanpa alkohol yang terbuat dari campuran jahe, serai, cengkeh, kayu manis, dan kayu secang.',
    image: 'https://tse1.mm.bing.net/th/id/OIP.w5cBjvGNucQ8yzUTnr3jAgHaE8?rs=1&pid=ImgDetMain&o=7&rm=3'
  },
  {
    name: 'Es Selendang Mayang',
    category: 'minuman',
    detail: 'Pencuci mulut manis menyegarkan berisi puding sagu aren warna-warni kenyal disiram santan gurih, sirup pandan, dan es batu.',
    image: 'https://palpos.disway.id/upload/0050ee1010566913579ed394a55b587a.jpg'
  },
  {
    name: 'Dodol Betawi',
    category: 'minuman',
    detail: 'Camilan manis legit bertekstur kenyal yang dimasak dalam wajan kawah besar di atas tungku kayu bakar selama berjam-jam.',
    image: 'https://www.indonesia.travel/contentassets/c918c40873d341a4ad230f998b50bc7f/dodol-betawi.jpeg'
  },
  {
    name: 'Laksa Betawi',
    category: 'makanan',
    detail: 'Ketupat dan bihun disiram kuah santan kuning kental kaya rempah, diberi ebi, telur, daun kemangi, dan emping renyah.',
    image: 'https://img-global.cpcdn.com/recipes/2e47d5812548a045/680x482cq70/laksa-betawi-foto-resep-utama.jpg'
  },
]

onMounted(() => {
  // jQuery Category Filtering
  $('.filter-btn').on('click', function(e) {
    e.stopPropagation()
    $('.filter-btn').removeClass('active')
    $(this).addClass('active')
    
    const filterValue = $(this).attr('data-filter')
    
    if (filterValue === 'all') {
      $('.kuliner-card').stop(true, true).fadeIn(400)
    } else {
      $('.kuliner-card').stop(true, true).fadeOut(200).promise().done(() => {
        $(`.kuliner-card[data-category="${filterValue}"]`).fadeIn(400)
      })
    }
  })

  // jQuery Food Card Click -> Change Image
  $('.kuliner-card').on('click', function() {
    $('.kuliner-card').removeClass('active-card')
    $(this).addClass('active-card')
    
    const imageUrl = $(this).attr('data-image')
    if (imageUrl) {
      $('.kuliner-photo').stop(true, true).fadeOut(250, function() {
        $(this).attr('src', imageUrl).fadeIn(300)
      })
    }
  })

  // Active state for first card
  $('.kuliner-card').first().addClass('active-card')
})
</script>

<template>
  <section class="page">
    <div class="intro">
      <p class="eyebrow">Wisata Kuliner Betawi</p>
      <h2>Cita Rasa Autentik Warisan Leluhur Betawi</h2>
      <p>
        Setu Babakan adalah surga kuliner Betawi. Anda bisa mencicipi jajanan legendaris 
        yang kini mulai jarang ditemui di pusat kota Jakarta dengan rasa yang terjamin keasliannya.
      </p>
    </div>

    <!-- Filter Buttons -->
    <div class="filter-container">
      <button class="filter-btn active" data-filter="all">Semua Menu</button>
      <button class="filter-btn" data-filter="makanan">Makanan Utama</button>
      <button class="filter-btn" data-filter="minuman">Camilan & Minuman</button>
    </div>

    <div class="layout">
      <div class="card-list">
        <article 
          v-for="food in foods" 
          :key="food.name" 
          class="card kuliner-card" 
          :data-category="food.category"
          :data-image="food.image"
          style="cursor: pointer;"
        >
          <div class="badge" :class="food.category">
            {{ food.category === 'makanan' ? 'Makanan Utama' : 'Camilan & Minuman' }}
          </div>
          <h3>{{ food.name }}</h3>
          <p>{{ food.detail }}</p>
        </article>
      </div>

      <div class="photo-grid">
        <img class="kuliner-photo" :src="foods[0].image" alt="Kuliner Setu Babakan" />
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
  font-size: clamp(2rem, 3.5vw, 3rem);
  font-weight: 850;
  color: #1f2937;
}

.eyebrow {
  margin: 0;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #d97706;
}

.intro p,
.card p {
  color: #4b5563;
  line-height: 1.75;
}

/* Filter Styling */
.filter-container {
  display: flex;
  gap: 12px;
  margin-bottom: 28px;
}

.filter-btn {
  padding: 10px 20px;
  border-radius: 999px;
  border: 1px solid rgba(21, 128, 61, 0.2);
  background: #fff;
  color: #15803d;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.25s ease;
}

.filter-btn:hover {
  background: rgba(21, 128, 61, 0.05);
}

.filter-btn.active {
  background: #15803d;
  color: #fff;
  border-color: #15803d;
  box-shadow: 0 4px 10px rgba(21, 128, 61, 0.2);
}

.layout {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 24px;
}

.card-list {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.card {
  padding: 24px;
  border: 1px solid rgba(21, 128, 61, 0.12);
  border-radius: 20px;
  background: #fff;
  position: relative;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.02);
  transition: all 0.25s ease;
}

.card.active-card {
  border-color: #15803d;
  background: #f7fee7;
  box-shadow: 0 6px 14px rgba(21, 128, 61, 0.08);
  transform: translateX(4px);
}

.card h3 {
  margin: 12px 0 8px;
  color: #15803d;
}

.badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 700;
}

.badge.makanan {
  background: rgba(21, 128, 61, 0.1);
  color: #15803d;
}

.badge.minuman {
  background: rgba(217, 119, 6, 0.1);
  color: #d97706;
}

.photo-grid {
  position: sticky;
  top: 100px;
  display: grid;
  gap: 18px;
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
  .layout {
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
