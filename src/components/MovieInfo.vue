<template>
  <div class="info-column">
    <span class="release-year">{{ movie.year }}</span>
    <h1 class="movie-title">{{ movie.title }}</h1>
    
    <div class="meta-badges">
      <span class="badge rating"><i class="bi bi-star-fill"></i> {{ movie.rating }}</span>
      <span class="badge runtime"><i class="bi bi-clock"></i> {{ movie.runtime }} min</span>
      <span class="badge language" v-if="movie.language">{{ movie.language }}</span>
    </div>

    <div class="genres-list">
      <span v-for="g in movie.genres" :key="g" class="genre-tag">{{ g }}</span>
    </div>

    <div class="storyline-section">
      <h2>Sinopsis</h2>
      <p class="overview">{{ movie.description }}</p>
    </div>

    <div class="additional-details">
      <div class="detail-item">
        <strong>Presupuesto:</strong> 
        <span>{{ movie.budget }}</span>
      </div>

      <div class="detail-item">
        <strong>Producción:</strong> 
        <span>{{ movie.production }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
  defineProps({
    movie: {
      type: Object,
      required: true
    }
  })
</script>

<style scoped>
  .info-column { 
    padding: 0; 
    width: 100%;
    display: flex;
    flex-direction: column;
  }

  .release-year { 
    color: #9ca3af; 
    font-weight: 500; 
    font-size: 1rem; 
  }

  .movie-title { 
    font-size: 2rem; 
    margin: 0.2rem 0 1rem 0; 
    font-weight: 700; 
    color: #ffffff;
    line-height: 1.2;
    word-break: break-word;
  }

  .meta-badges { 
    display: flex; 
    flex-wrap: wrap; 
    gap: 0.6rem; 
    margin-bottom: 1.2rem; 
  }

  .badge { 
    background-color: #191a23; 
    padding: 0.4rem 0.7rem; 
    border-radius: 6px; 
    font-size: 0.8rem; 
    border: 1px solid #272833;
    color: #ffffff;
  }

  .badge.rating {
    color: #ffb800; 
    font-weight: bold; 
  }

  .genres-list {
    display: flex; 
    flex-wrap: wrap; 
    gap: 0.5rem; 
    margin-bottom: 1.5rem; 
  }

  .genre-tag { 
    background-color: rgba(229, 9, 20, 0.15); 
    color: #e50914; 
    padding: 0.3rem 0.7rem; 
    border-radius: 20px; 
    font-size: 0.8rem; 
    font-weight: 500; 
  }

  .storyline-section h2 { 
    font-size: 1.2rem; 
    margin-bottom: 0.5rem; 
    color: #ffffff;
  }

  .overview { 
    color: #d1d5db; 
    line-height: 1.6; 
    font-size: 0.9rem; 
  }

  .additional-details { 
    margin-top: 1.5rem; 
    padding-top: 1.2rem; 
    border-top: 1px solid #272833;
    display: flex; 
    flex-direction: column; 
    gap: 0.6rem; 
  }

  .detail-item strong { 
    color: #9ca3af; 
    margin-right: 0.5rem; 
  }

  .detail-item span {
    color: #ffffff;
  }

  @media (min-width: 992px) {
    .release-year {
      font-size: 1.1rem;
    }

    .movie-title { 
      font-size: 3.5rem; 
    }

    .info-column { 
      flex: 1; 
    }

    .meta-badges {
      gap: 0.8rem;
      margin-bottom: 1.5rem;
    }

    .badge {
      font-size: 0.85rem;
      padding: 0.4rem 0.8rem;
    }

    .genres-list {
      margin-bottom: 2rem;
    }

    .storyline-section h2 {
      font-size: 1.3rem;
    }

    .overview {
      font-size: 0.95rem;
    }

    .additional-details {
      margin-top: 2rem;
      padding-top: 1.5rem;
      gap: 0.8rem;
    }
  }
</style>