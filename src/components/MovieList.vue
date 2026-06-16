<template>
  <div class="movies-grid">
    <div v-for="item in movies" :key="item.id">
      
      <ArtistCard v-if="item.isArtist" :artist="item" />
      <MovieCard v-else :movie="item" />

    </div>
  </div>
</template>

<script setup>
  import MovieCard from './MovieCard.vue'
  import ArtistCard from './ArtistCard.vue' 

  defineProps({
    movies: {
      type: Array,
      required: true
    }
  })
</script>

<style scoped>
  .movies-grid-container {
    width: 100%;
    max-width: 100%;
    overflow: hidden; 
    box-sizing: border-box;
  }

  .movies-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
    gap: 1rem; 
    width: 100%;
    box-sizing: border-box;
  }

  .grid-item {
    display: flex;
    flex-direction: column;
    height: 100%; 
    min-width: 0; 
  }

  @media (min-width: 992px) {
    .movies-grid {
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: 2rem; 
    }
  }
</style>