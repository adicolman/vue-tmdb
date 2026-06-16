<template>
  <div class="movie-card">
    <div class="poster-container">
      <img 
        :src="movie.poster" 
        :alt="movie.title" 
        class="card-img" 
        @error="reemplazarPorPlaceholder" 
      />
      <span class="rating-badge">★ {{ movie.rating }}</span>
    </div>

    <div class="card-body">
      <h4 class="card-title">{{ movie.title }}</h4>
      <div class="card-meta">
        <p class="card-year">{{ movie.year }}</p>
        <RouterLink :to="'/detalle/' + movie.id" class="detail-link">
          Ver Detalle
        </RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup>
  const reemplazarPorPlaceholder = (event) => {
    event.target.onerror = null 
    event.target.src = 'https://via.placeholder.com/500x750/13141f/9ca3af?text=Cinephilia'
  }

  defineProps({
    movie: {
      type: Object,
      required: true
    }
  })
</script>

<style scoped>
  .movie-card { 
    background-color: #13141f; 
    border-radius: 12px; 
    overflow: hidden; 
    border: 1px solid #232431; 
    display: flex;
    flex-direction: column;
    height: 100%;
    width: 100%; 
    min-width: 0; 
    box-sizing: border-box;
  }

  .poster-container {
    position: relative; 
    width: 100%;
  }

  .card-img { 
    width: 100%; 
    aspect-ratio: 2 / 3; 
    object-fit: cover; 
    display: block;
  }
  
  .rating-badge { 
    position: absolute; 
    top: 8px;
    left: 8px; 
    background: rgba(17, 18, 26, 0.85); 
    color: #ffb800; 
    padding: 3px 6px; 
    border-radius: 4px; 
    font-size: 0.7rem; 
    font-weight: bold; 
    backdrop-filter: blur(4px);
  }

  .card-body {
    padding: 0.8rem;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
  }

  .card-title { 
    font-size: 0.85rem; 
    margin: 0 0 0.4rem 0; 
    color: white; 
    font-weight: 600;
    display: block;
    width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .card-meta { 
    display: flex; 
    justify-content: space-between; 
    align-items: center; 
    margin-top: auto;
    width: 100%;
  }

  .card-meta p { 
    font-size: 0.75rem; 
    color: #9ca3af; 
    margin: 0; 
  }

  .detail-link { 
    color: #e50914; 
    text-decoration: none; 
    font-size: 0.75rem; 
    font-weight: 600; 
  }

  img {
    color: transparent; 
  }

  img:not([src]), img[src=""] {
    opacity: 0;
  }

  @media (min-width: 992px) {
    .movie-card {
      transition: transform 0.2s ease, box-shadow 0.2s ease; 
    }
    
    .movie-card:hover { 
      transform: translateY(-6px); 
      box-shadow: 0 12px 24px rgba(0, 0, 0, 0.5);
      border-color: rgba(255, 255, 255, 0.1);
    }

    .card-body {
      padding: 1rem;
    }

    .card-title {
      font-size: 0.95rem;
    }

    .card-meta p,
    .detail-link {
      font-size: 0.8rem;
    }

    .detail-link:hover { 
      text-decoration: underline; 
    }
  }
</style>