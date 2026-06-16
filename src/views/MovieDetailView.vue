<template>
  <div v-if="movie" class="detail-container">

    <button @click="volverAtras" class="back-btn">
      <i class="bi bi-arrow-left"></i>
      <span>Volver</span>
    </button>
    
    <div 
      class="hero-background" 
      :style="{ backgroundImage: `url(${movie.backdrop})` }"
    >
      <div class="hero-overlay"></div>
    </div>

    <div class="detail-content">
      
      <MovieHeader 
        :poster="movie.poster"
        :is-favorite="esFavorito"
        @toggle-favorite="toggleFavorito"
      />

      <MovieInfo :movie="movie" />
      
    </div>
  </div>
  
  <div v-else class="loading-state">
    <div class="spinner"></div>
    <p>Cargando detalles de la película...</p>
  </div>
</template>

<script setup>
  import { ref, onMounted, computed } from 'vue'
  import { useRoute, useRouter  } from 'vue-router'
  import MovieHeader from '@/components/MovieHeader.vue'
  import MovieInfo from '@/components/MovieInfo.vue'

  const route = useRoute()
  const router = useRouter()
  const movie = ref(null)
  const favoritos = ref([])

  const API_KEY = '62f91699b909468d51dd77f77ddf3d54'

  const esFavorito = computed(() => {
    if (!movie.value) return false
    return favoritos.value.some(fav => fav.id === movie.value.id)
  })

  const volverAtras = () => {
    if (window.history.length > 1) {
      router.back() 
    } else {
      router.push('/') 
    }
  }

  onMounted(() => {
    const movieId = route.params.id
    
    const localFavs = localStorage.getItem('peliculas_favoritas')
    if (localFavs) favoritos.value = JSON.parse(localFavs)

    const url = `https://api.themoviedb.org/3/movie/${movieId}?api_key=${API_KEY}&language=es-ES`
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        movie.value = {
          id: data.id,
          title: data.title,
          year: data.release_date ? data.release_date.split('-')[0] : 'N/A',
          rating: data.vote_average ? data.vote_average.toFixed(1) : '0.0',
          runtime: data.runtime || 'N/A',
          language: data.original_language ? data.original_language.toUpperCase() : '',
          genres: data.genres ? data.genres.map(g => g.name) : [],
          description: data.overview || 'No hay una sinopsis disponible en español.',
          budget: data.budget > 0 ? '$' + data.budget.toLocaleString() : 'No disponible',
          production: data.production_companies ? data.production_companies.map(c => c.name).join(', ') : 'No disponible',
          poster: data.poster_path ? `https://image.tmdb.org/t/p/w500${data.poster_path}` : 'https://via.placeholder.com/400x600',
          backdrop: data.backdrop_path ? `https://image.tmdb.org/t/p/w1280${data.backdrop_path}` : ''
        }
      })
      .catch((error) => console.error('Error al traer detalles:', error))
  })

  const toggleFavorito = () => {
    if (!movie.value) return
    
    const index = favoritos.value.findIndex(fav => fav.id === movie.value.id)
    if (index >= 0) {
      favoritos.value.splice(index, 1)
    } else {
      favoritos.value.push({
        id: movie.value.id,
        title: movie.value.title,
        year: movie.value.year,
        poster: movie.value.poster,
        description: movie.value.description,
        rating: movie.value.rating
      })
    }

    localStorage.setItem('peliculas_favoritas', JSON.stringify(favoritos.value))
  }
</script>

<style scoped>
  .detail-container { 
    position: relative; 
    min-height: 100vh; 
    background-color: #0c0d14; 
    color: white; 
    padding-bottom: 4rem; 
    overflow-x: hidden; 
  }

  .hero-background { 
    position: absolute; 
    top: 0; 
    left: 0; 
    width: 100%; 
    height: 60vh; 
    background-size: cover; 
    background-position: center 20%;
    z-index: 1; 
  }

  .hero-overlay { 
    width: 100%; 
    height: 100%; 
    background: linear-gradient(180deg, rgba(12, 13, 20, 0.2) 0%, rgba(12, 13, 20, 0.6) 60%, rgba(12, 13, 20, 1) 100%); 
  }

  .detail-content { 
    position: relative; 
    z-index: 2; 
    padding-top: 35vh; 
    display: flex; 
    flex-direction: column; 
    gap: 2rem; 
    max-width: 1200px;
    margin: 0 auto; 
    padding-left: 1.5rem; 
    padding-right: 1.5rem; 
  }

  .main-header-component {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .back-btn {
    position: fixed; 
    top: 75px;      
    left: 1rem;
    z-index: 1010;  
    background: rgba(17, 18, 26, 0.85); 
    color: #ffffff;
    border: 1px solid rgba(255, 255, 255, 0.1);
    padding: 0.5rem 1rem;
    border-radius: 20px;
    font-size: 0.85rem;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 0.4rem;
    cursor: pointer;
    backdrop-filter: blur(8px);
    transition: all 0.2s ease;
    -webkit-tap-highlight-color: transparent;
  }

  .detail-content { 
    position: relative; 
    z-index: 2; 
    padding-top: 25vh;
    display: flex; 
    flex-direction: column; 
    gap: 2rem; 
    max-width: 1200px;
    margin: 0 auto; 
    padding-left: 1.5rem; 
    padding-right: 1.5rem; 
  }

  .loading-state { 
    display: flex; 
    flex-direction: column; 
    justify-content: center; 
    align-items: center; 
    height: 70vh; 
    color: #9ca3af; 
  }

  .spinner { 
    border: 4px solid #191a23; 
    width: 40px; 
    height: 40px; 
    border-radius: 50%; 
    border-left-color: #e50914; 
    animation: spin 1s linear infinite; 
    margin-bottom: 1rem; 
  }

  @keyframes spin { 
    0% { transform: rotate(0deg); } 
    100% { transform: rotate(360deg); } 
  }

  @media (min-width: 992px) {
    .back-btn {
      position: absolute; 
      top: 2rem;
      left: 2rem;
      z-index: 10; 
      background: rgba(17, 18, 26, 0.6);
      padding: 0.6rem 1.2rem;
      font-size: 0.9rem;
    }

    .back-btn:hover {
      background: #ffffff;
      color: #11121a;
      transform: translateX(-4px); 
    }

    .detail-content {
      flex-direction: row;
      align-items: flex-start; 
      gap: 4rem;
      padding-top: 45vh; 
    }
  }
</style>