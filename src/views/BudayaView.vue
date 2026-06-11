<script setup>
import { onMounted } from 'vue'

const stories = [
  {
    name: 'Ondel-Ondel',
    detail: 'Sepasang boneka raksasa ikonik setinggi 2,5 meter yang dianyam dari bambu. Melambangkan perlindungan leluhur dan penyemarak pesta rakyat.',
    image: 'https://tse3.mm.bing.net/th/id/OIP.hqX6aB51vu37JMzUVxwlaAHaE8?rs=1&pid=ImgDetMain&o=7&rm=3'
  },
  {
    name: 'Gambang Kromong',
    detail: 'Musik orkestra perpaduan harmonis antara alat musik khas Tionghoa (seperti kongahyan, tehyan) dan gamelan tradisional Betawi.',
    image: 'https://tse1.mm.bing.net/th/id/OIP.W9O_Tpd0xuKXvtcX_HufaAHaE5?rs=1&pid=ImgDetMain&o=7&rm=3'
  },
  {
    name: 'Tari Sirih Kuning',
    detail: 'Tari pergaulan Betawi yang dibawakan berpasangan dengan gerakan dinamis untuk menyambut tamu kehormatan dan pengantin.',
    image: 'https://2.bp.blogspot.com/-eWB3HdDKj8A/VFDFsaRN3BI/AAAAAAAAMGc/nwruV2lhaSY/s1600/DSC00802.JPG'
  },
  {
    name: 'Lenong Betawi',
    detail: 'Seni teater sandiwara rakyat Betawi dengan dialog penuh canda spontan, pantun jenaka, serta pesan moral sosial.',
    image: 'https://tse2.mm.bing.net/th/id/OIP.0mkA2cINzDSIRsE8fqu1XQHaE8?rs=1&pid=ImgDetMain&o=7&rm=3'
  },
]

onMounted(() => {
  // jQuery Budaya Interactive & Image Switcher
  $('.budaya-card').on('click', function() {
    $('.budaya-card').removeClass('active-card')
    $(this).addClass('active-card')
    
    const imageUrl = $(this).attr('data-image')
    const title = $(this).attr('data-title')
    
    if (imageUrl) {
      $('.budaya-photo').stop(true, true).fadeOut(250, function() {
        $(this).attr('src', imageUrl).fadeIn(300)
      })
    }
    
    if (title) {
      $('.showcase-title').stop(true, true).fadeOut(150, function() {
        $(this).text(title).fadeIn(150)
      })
    }
  })

  // Set first card active initially
  $('.budaya-card').first().addClass('active-card')

  // jQuery Quiz Interactive
  $('.quiz-option').on('click', function() {
    $('.quiz-option').removeClass('selected correct incorrect')
    $(this).addClass('selected')
    
    const isCorrect = $(this).attr('data-correct') === 'true'
    const $feedback = $('.quiz-feedback')
    
    if (isCorrect) {
      $(this).addClass('correct')
      $feedback
        .removeClass('error-msg')
        .addClass('success-msg')
        .html('<strong>Benar!</strong> Gambang Kromong memadukan unsur gamelan Jawa-Betawi dengan alat musik gesek khas Tionghoa.')
        .stop(true, true)
        .slideDown(300)
    } else {
      $(this).addClass('incorrect')
      $feedback
        .removeClass('success-msg')
        .addClass('error-msg')
        .html('<strong>Kurang tepat.</strong> Petunjuk: Cari orkestra yang menggunakan instrumen gesek seperti Tehyan dan Kongahyan.')
        .stop(true, true)
        .slideDown(300)
    }
  })
})
</script>

<template>
  <section class="page">
    <div class="intro">
      <p class="eyebrow">Seni & Budaya Betawi</p>
      <h2>Kesenian Rakyat yang Eksotis dan Sarat Makna</h2>
      <p>
        Setu Babakan menyelenggarakan pertunjukan seni mingguan gratis. 
        Mari pelajari ragam budaya Betawi yang kaya akan nilai toleransi, keceriaan, dan keterbukaan.
      </p>
    </div>

    <!-- Different Layout: Split Layout, Image on Left, Culture List on Right -->
    <div class="culture-section-layout">
      <!-- Left Column: Showcase Image and overlay title -->
      <div class="showcase-container">
        <img class="budaya-photo" :src="stories[0].image" alt="Seni Budaya Betawi" />
        <div class="showcase-overlay">
          <span class="overlay-tag">Seni Aktif</span>
          <h4 class="showcase-title">{{ stories[0].name }}</h4>
        </div>
      </div>

      <!-- Right Column: Interactive List -->
      <div class="culture-list">
        <article 
          v-for="story in stories" 
          :key="story.name" 
          class="card budaya-card" 
          :data-image="story.image"
          :data-title="story.name"
          style="cursor: pointer;"
        >
          <h3>{{ story.name }}</h3>
          <p>{{ story.detail }}</p>
        </article>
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

/* Different Layout: Split view image on left */
.culture-section-layout {
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 28px;
  margin-bottom: 40px;
  align-items: start;
}

.showcase-container {
  position: sticky;
  top: 100px;
  height: 480px;
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.08);
  border: 4px solid #fff;
  outline: 1px solid rgba(21, 128, 61, 0.08);
}

.budaya-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.showcase-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.8) 100%);
  color: #fff;
  padding: 30px 24px 20px;
}

.overlay-tag {
  display: inline-block;
  background: #d97706;
  color: #fff;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 999px;
  margin-bottom: 6px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.showcase-title {
  margin: 0;
  font-size: 1.4rem;
  font-weight: 750;
}

.culture-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.card {
  padding: 24px;
  border: 1px solid rgba(21, 128, 61, 0.12);
  border-radius: 20px;
  background: #fff;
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
  margin: 0 0 10px;
  color: #15803d;
  font-size: 1.25rem;
}

/* Quiz Styling */
.quiz-section {
  background: #f7fee7;
  border: 1px solid rgba(21, 128, 61, 0.2);
  padding: 32px;
  border-radius: 24px;
  box-shadow: 0 8px 16px rgba(21, 128, 61, 0.04);
}

.quiz-section h3 {
  margin: 0 0 8px;
  color: #15803d;
  font-size: 1.4rem;
}

.quiz-question {
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 20px;
  font-size: 1.05rem;
}

.quiz-options {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 480px;
}

.quiz-option {
  padding: 14px 20px;
  border-radius: 12px;
  border: 1px solid rgba(21, 128, 61, 0.25);
  background: #fff;
  color: #1f2937;
  font-weight: 600;
  text-align: left;
  cursor: pointer;
  transition: all 0.2s ease;
}

.quiz-option:hover {
  background: rgba(21, 128, 61, 0.05);
  transform: translateX(4px);
}

.quiz-option.selected {
  border-color: #15803d;
}

.quiz-option.correct {
  background: #dcfce7;
  color: #15803d;
  border-color: #15803d;
}

.quiz-option.incorrect {
  background: #fee2e2;
  color: #b91c1c;
  border-color: #b91c1c;
}

.quiz-feedback {
  margin-top: 20px;
  padding: 16px;
  border-radius: 12px;
  max-width: 480px;
  font-size: 0.95rem;
  line-height: 1.5;
}

.success-msg {
  background: #dcfce7;
  color: #15803d;
  border-left: 4px solid #15803d;
}

.error-msg {
  background: #fee2e2;
  color: #b91c1c;
  border-left: 4px solid #b91c1c;
}

@media (max-width: 900px) {
  .culture-section-layout {
    grid-template-columns: 1fr;
  }
  
  .showcase-container {
    position: relative;
    top: 0;
    height: 320px;
  }
}
</style>
