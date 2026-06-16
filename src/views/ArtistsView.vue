<template>
  <div class="artists-container">
    <header class="page-header">
      <h1 class="page-title">
        <i class="bi bi-people-fill title-icon"></i> Artistas Populares
      </h1>
      <p class="page-subtitle">Las celebridades y actores que son tendencia esta semana</p>
    </header>

    <div class="artists-grid" v-if="listaArtistas.length > 0">
      <div v-for="actor in listaArtistas" :key="actor.id" class="artist-card">
        <img 
          :src="actor.image" 
          :alt="actor.name" 
          class="artist-img" 
        />

        <div class="artist-info">
          <h4>{{ actor.name }}</h4>
          <p class="known-for">{{ actor.knownFor }}</p>
          <span class="rating-badge">★ Popularidad: {{ actor.popularity }}</span>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
  import { ref, onMounted } from 'vue'

  const listaArtistas = ref([])
  const API_KEY = '62f91699b909468d51dd77f77ddf3d54'

  onMounted(() => {
    fetch(`https://api.themoviedb.org/3/person/popular?api_key=${API_KEY}&language=es-ES&page=1`)
      .then((res) => res.json())
      .then((data) => {
        listaArtistas.value = data.results.map(item => ({
          id: item.id,
          name: item.name,
          knownFor: item.known_for && item.known_for.length > 0 ? (item.known_for[0].title || item.known_for[0].name) : 'Actuación',
          image: item.profile_path ? `https://image.tmdb.org/t/p/w500${item.profile_path}` : 'https://via.placeholder.com/400x600',
          popularity: item.popularity ? item.popularity.toFixed(0) : 'N/A'
        }))
      })
      .catch((err) => console.error('Error al cargar la lista de artistas:', err))
  })
</script>

<style scoped>
  .artists-container {
    width: 100%;
    min-height: 100vh;
    background-color: #11121a;
    padding: 1.5rem 1rem; 
    box-sizing: border-box;
  }

  .page-header {
    margin-bottom: 1.5rem;
    border-bottom: 1px solid #232431;
    padding-bottom: 1rem;
  }

  .page-title {
    font-size: 1.6rem; 
    font-weight: 700;
    color: white;
    display: flex;
    align-items: center;
    margin-bottom: 0.4rem;
    gap: 0.6rem;
  }

  .title-icon {
    color: #e50914; 
  }

  .page-subtitle {
    color: #9ca3af;
    font-size: 0.85rem;
    margin: 0;
  }

  .artists-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: 1rem; 
  }

  .artist-card {
    background-color: #13141f;
    border-radius: 12px;
    overflow: hidden;
    border: 1px solid #232431;
    display: flex;
    flex-direction: column;
    height: 100%; 
  }

  .img-wrapper {
    width: 100%;
    aspect-ratio: 2 / 3; 
    overflow: hidden;
  }

  .artist-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .artist-info {
    padding: 0.8rem;
    display: flex;
    flex-direction: column;
    flex: 1;
  }

  .artist-info h4 {
    font-size: 0.9rem;
    color: white;
    font-weight: 600;
    margin: 0 0 0.3rem 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .known-for {
    font-size: 0.75rem;
    color: #9ca3af;
    margin: 0 0 0.5rem 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .rating-badge {
    color: #ffb800;
    font-size: 0.7rem;
    font-weight: bold;
    margin-top: auto; 
  }

  @media (min-width: 992px) {
    .artists-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 2rem 3rem; 
    }

    .page-header {
      margin-bottom: 2.5rem;
      padding-bottom: 1.5rem;
    }

    .page-title {
      font-size: 2rem;
      gap: 0.8rem;
    }

    .page-subtitle {
      font-size: 1rem;
    }

    .artists-grid {
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: 2rem;
    }

    .artist-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 10px 20px rgba(0, 0, 0, 0.5);
      border-color: rgba(255, 255, 255, 0.1);
    }

    .artist-info {
      padding: 1rem;
    }

    .artist-info h4 {
      font-size: 0.95rem;
    }

    .known-for {
      font-size: 0.8rem;
    }

    .rating-badge {
      font-size: 0.75rem;
    }
  }
</style>