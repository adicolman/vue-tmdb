<template>
  <div class="genre-tabs-container">
    <div class="genre-tabs-track">
      <button 
        v-for="genre in genresList" 
        :key="genre.id"
        class="tab-btn" 
        :class="{ active: generoActivo === genre.id }" 
        @click="$emit('filtrar-genero', genre.id)"
      >
        {{ genre.name }}
      </button>
    </div>
  </div>
</template>

<script setup>
  import { ref } from 'vue'

  defineProps({
    generoActivo: {
      type: String,
      required: true
    }
  })

  defineEmits(['filtrar-genero'])

  const genresList = ref([
    { id: '', name: 'Todas' },
    { id: '28', name: 'Acción' },
    { id: '35', name: 'Comedia' },
    { id: '18', name: 'Drama' },
    { id: '14', name: 'Fantasía' },
    { id: '878', name: 'Ciencia Ficción' }
  ])
</script>

<style scoped>
  .genre-tabs-container {
    width: 100%;
    overflow-x: auto;   
    overflow-y: hidden;
    padding: 0.2rem 1rem 0.6rem 1rem; 
    margin-left: -1rem;  
    margin-right: -1rem;
    margin-bottom: 1.5rem;
    -webkit-overflow-scrolling: touch; 
    scroll-behavior: smooth;
    box-sizing: content-box;
  }

  .genre-tabs-container::-webkit-scrollbar {
    display: none;
  }

  .genre-tabs-container {
    scrollbar-width: none; 
  }

  .genre-tabs-track {
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap; 
    gap: 0.6rem;
    width: max-content; 
  }

  .tab-btn {
    background-color: #191a23;
    border: 1px solid #272833;
    color: #9ca3af;
    padding: 0.6rem 1.2rem; 
    border-radius: 20px;
    font-size: 0.85rem;
    font-weight: 500;
    cursor: pointer;
    white-space: nowrap; 
    flex-shrink: 0; 
    transition: all 0.2s ease;
    -webkit-tap-highlight-color: transparent; 
  }

  .tab-btn.active {
    background-color: rgba(229, 9, 20, 0.15);
    color: #e50914;
    border-color: #e50914;
    font-weight: 600;
  }

  @media (min-width: 992px) {
    .genre-tabs-container {
      overflow-x: visible;
      margin-left: 0;
      margin-right: 0;
      padding: 0 0 0.3rem 0;
    }

    .genre-tabs-track {
      width: 100%;
      flex-wrap: wrap; 
      gap: 0.5rem;
    }

    .tab-btn {
      padding: 0.5rem 1rem; 
      flex-shrink: 1;
    }

    .tab-btn:hover {
      color: white;
      border-color: rgba(255, 255, 255, 0.2);
    }

  }
</style>