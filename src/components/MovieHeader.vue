<template>
  <div class="poster-column">
    <img 
      :src="poster" 
      alt="Póster de la película" 
      class="main-poster"
    />
    
    <button
      @click="$emit('toggle-favorite')" 
      class="btn-fav" 
      :class="{ 'is-fav': isFavorite }"
      >
      <i class="bi" :class="isFavorite ? 'bi-heart-fill' : 'bi-heart'"></i>
      {{ isFavorite ? 'Quitar de Favoritos' : 'Añadir a Favoritos' }}
    </button>
  </div>
</template>

<script setup>
  defineProps({
    poster: {
      type: String,
      default: 'https://via.placeholder.com/400x600'
    },
    isFavorite: {
      type: Boolean,
      default: false
    }
  })

  defineEmits(['toggle-favorite'])
</script>

<style scoped>
  .poster-column {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1.2rem;
    width: 100%; 
  }

  .poster-wrapper {
    width: 100%;
    max-width: 260px; 
    aspect-ratio: 2 / 3;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.8);
    border: 1px solid rgba(255, 255, 255, 0.1);
  }

  .main-poster {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .btn-fav {
    width: 100%;
    max-width: 260px;
    padding: 0.8rem;
    border-radius: 8px;
    border: 1px solid #272833;
    background-color: #191a23;
    color: white;
    font-weight: 600;
    font-size: 0.9rem;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    transition: all 0.3s ease;
    -webkit-tap-highlight-color: transparent;
  }

  .btn-fav.is-fav {
    background-color: #e50914;
    border-color: #e50914;
  }

  @media (min-width: 992px) {
    .poster-column {
      flex-shrink: 0;
      width: 320px; 
    }

    .poster-wrapper {
      max-width: 320px; 
    }

    .btn-fav {
      max-width: 320px;
      font-size: 0.95rem;
    }

    .btn-fav:hover {
      border-color: #e50914;
      background-color: #232431;
    }
  }
</style>