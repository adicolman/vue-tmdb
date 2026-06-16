<template>
  <aside class="right-panel-sidebar">
    
    <div class="sidebar-search-block">
      <SearchBar 
        :texto-busqueda="textoBusqueda" 
        @buscar-texto="(texto) => $emit('buscar-propio', texto)" 
      />
    </div>

    <div class="sidebar-block">
      <h3 class="block-title">
        <i class="bi bi-graph-up-arrow text-danger"></i> Tendencias
      </h3>
      
      <div class="compact-list">
        <div v-for="item in trending" :key="item.id" class="compact-card">
          <img :src="item.poster" :alt="item.title" class="compact-img" />
          <div class="compact-info">
            <h4>{{ item.title }}</h4>
            <p>{{ item.year }}</p>
            <span class="imdb-badge">★ {{ item.rating }}</span>
          </div>
        </div>
      </div>
      
      <button class="see-more-btn">Ver más</button>
    </div>

    <div class="sidebar-block">
      <h3 class="block-title">
        <i class="bi bi-people-fill text-danger"></i> Artistas Populares
      </h3>
      
      <div class="compact-list">
        <div v-for="item in artists" :key="item.id" class="compact-card">
          <img :src="item.image" :alt="item.name" class="compact-img" />
          <div class="compact-info">
            <h4>{{ item.name }}</h4>
            <p class="known-for-text">{{ item.knownFor }}</p>
            <span class="imdb-badge">★ Popular</span>
          </div>
        </div>
      </div>
      
      <RouterLink to="/artistas" class="see-more-btn">
        Ver más
      </RouterLink>
    </div>
  </aside>
</template>

<script setup>
  import SearchBar from './SearchBar.vue' 

  defineProps({
    trending: {
      type: Array,
      required: true
    },
    artists: {
      type: Array,
      required: true
    },
    textoBusqueda: {
      type: String,
      default: ''
    }
  })

  defineEmits(['buscar-propio'])
</script>

<style scoped>
  .right-panel-sidebar { 
    display: none; 
  }

  @media (min-width: 1200px) { 
    .right-panel-sidebar { 
      display: flex;
      flex-direction: column;
      width: 280px; 
      min-width: 280px; 
      position: sticky; 
      top: 0;
      height: 100vh;
      padding: 2rem 1.5rem;
      gap: 1.5rem; 
      border-left: 1px solid #232431; 
    }

    .sidebar-search-block {
      margin-bottom: 0.5rem;
      display: block; 
    }

    .sidebar-block {
      margin-bottom: 0.5rem;
    }

    .block-title {
      font-size: 0.95rem;
      color: #ffffff;
      font-weight: 700;
      letter-spacing: 0.03rem;
      margin-bottom: 1.2rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .compact-list {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .compact-card {
      display: flex;
      gap: 1rem;
      align-items: center;
      transition: transform 0.2s ease;
    }

    .compact-card:hover {
      transform: translateX(4px); 
    }

    .compact-img {
      width: 50px;
      height: 65px;
      object-fit: cover;
      border-radius: 8px; 
      border: 1px solid rgba(255, 255, 255, 0.05);
    }

    .compact-info h4 { 
      font-size: 0.85rem; 
      margin: 0 0 0.4rem 0; 
      color: white; 
      white-space: nowrap; 
      overflow: hidden; 
      text-overflow: ellipsis; 
      max-width: 150px; 
    }

    .compact-info p { 
      font-size: 0.75rem; 
      color: #9ca3af; 
      margin: 0; 
    }

    .known-for-text {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 150px;
    }

    .imdb-badge { 
      color: #ffb800; 
      font-size: 0.75rem; 
      font-weight: bold; 
      display: inline-block;
      margin-top: 0.15rem;
    }

    .see-more-btn {
      display: block;
      width: 100%; 
      background-color: #e50914; 
      color: #ffffff;
      text-align: center;
      border: none;
      padding: 0.6rem;
      border-radius: 10px;
      font-size: 0.85rem;
      font-weight: 600;
      cursor: pointer;
      margin-top: 1.2rem;
      transition: background-color 0.2s ease;
      text-decoration: none;
    }

    .see-more-btn:hover {
      background-color: #b81d1d; 
    }
  }
</style>