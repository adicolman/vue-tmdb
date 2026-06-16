<template>
  <div class="favorites-container">
    <header class="page-header">
      <h1 class="page-title">
        <i class="bi bi-heart-fill title-icon"></i> Mis Favoritos
      </h1>
      <p class="page-subtitle">Las películas que guardaste para ver más tarde</p>
    </header>

    <MovieList :movies="misFavoritos" />
  </div>
</template>

<script setup>
  import { ref, onMounted } from 'vue'
  import MovieList from '@/components/MovieList.vue'

  const misFavoritos = ref([])

  onMounted(() => {
    const datosLocales = localStorage.getItem('peliculas_favoritas')
    
    if (datosLocales) {
      misFavoritos.value = JSON.parse(datosLocales)
    }
  })
</script>

<style scoped>
  .favorites-container {
    width: 100%;
    min-height: 100vh;
    background-color: #11121a; 
    padding: 5.5rem 1rem 2rem 1rem; 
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
    display: inline-block;
  }

  .page-subtitle {
    color: #9ca3af;
    font-size: 0.9rem; 
    margin: 0;
  }

  .catalog-grid-wrapper {
    width: 100%;
    display: block;
    animation: fadeIn 0.4s ease-in-out;
  }

  .empty-favorites {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 40vh;
    text-align: center;
    padding: 0 1rem;
  }

  .empty-icon {
    font-size: 3rem;
    color: #232431;
    margin-bottom: 1rem;
  }

  .empty-favorites h3 {
    color: #9ca3af;
    margin: 0;
    font-size: 1.2rem;
    font-weight: 600;
  }

  .empty-favorites p {
    color: #4b5563;
    max-width: 280px;
    font-size: 0.85rem;
    margin: 0;
    line-height: 1.4;
  }

  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  @media (min-width: 992px) {
    .favorites-container {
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

    .empty-favorites {
      min-height: 40vh;
    }

    .empty-icon {
      font-size: 3.5rem;
    }

    .empty-favorites p {
      max-width: 350px;
      font-size: 0.95rem;
    }
  }
</style>