<template>
  <div class="mini-search">
    <i class="bi bi-search mini-search-icon"></i>
    <input 
      :value="textoBusqueda"
      @input="$emit('buscar-texto', $event.target.value)"
      type="text" 
      placeholder="Buscar por título..." 
      class="mini-input"
    />
  </div>
</template>

<script setup>
  defineProps({
    textoBusqueda: {
      type: String,
      default: ''
    }
  })

  defineEmits(['buscar-texto'])
</script>

<style scoped>
  .mini-search { 
    position: relative; 
    display: flex; 
    align-items: center; 
    width: 100%; 
    margin: 0 auto;
  }
  
  .mini-search-icon { 
    position: absolute; 
    left: 14px; 
    color: #9ca3af; 
    font-size: 0.9rem; 
  }

  .mini-input { 
    width: 100%; 
    background-color: #191a23; 
    border: 1px solid #272833; 
    color: white; 
    padding: 0.8rem 0.8rem 0.8rem 2.5rem; 
    border-radius: 20px; 
    font-size: 0.85rem; 
    outline: none; 
    transition: all 0.2s ease; 
  }

  .mini-input:focus { 
    border-color: #e50914; 
    background-color: #1e1f2a; 
  }

  @media (min-width: 992px) {
    .mini-input { 
      padding: 0.7rem 0.7rem 0.7rem 2.5rem; 
      font-size: 0.85rem;
    }
  }
</style>