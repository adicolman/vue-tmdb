<template>
  <div class="mobile-top-bar">
    <div class="sidebar-brand">
      <i class="bi bi-play-circle-fill brand-icon"></i>
    </div>

    <div class="mobile-navbar-search">
      <SearchBar 
        :texto-busqueda="textoBusqueda" 
        @buscar-texto="(texto) => $emit('buscar-global', texto)" 
      />
    </div>

    <button class="hamburger-btn" @click="menuAbierto = !menuAbierto">
      <i class="bi" :class="menuAbierto ? 'bi-x-lg' : 'bi-list'"></i>
    </button>
  </div>

  <nav class="sidebar-navigation" :class="{ 'menu-open': menuAbierto }">
    <div class="sidebar-brand desktop-brand">
      <i class="bi bi-play-circle-fill brand-icon"></i>
      <span>Cinephilia<span class="dot">.</span></span>
    </div>

    <div class="menu-section">
      <span class="section-label">Películas</span>
      <div class="nav-links-stack">
        <RouterLink to="/" class="sidebar-link" @click="cerrarMenu">
          <i class="bi bi-fire"></i>
          <span>Populares</span>
        </RouterLink>
        
        <RouterLink to="/cartelera" class="sidebar-link" @click="cerrarMenu">
          <i class="bi bi-collection-play-fill"></i>
          <span>En Cartelera</span>
        </RouterLink>

        <RouterLink to="/mejores" class="sidebar-link" @click="cerrarMenu">
          <i class="bi bi-trophy-fill"></i>
          <span>Mejor Valoradas</span>
        </RouterLink>

        <RouterLink to="/animes" class="sidebar-link" @click="cerrarMenu">
          <i class="bi bi-stars"></i>
          <span>Animes Japoneses</span>
        </RouterLink>
      </div>
    </div>

    <div class="menu-section">
      <span class="section-label">Series</span>
      <div class="nav-links-stack">
        <RouterLink to="/tv-populares" class="sidebar-link" @click="cerrarMenu">
          <i class="bi bi-tv"></i>
          <span>Series Populares</span>
        </RouterLink>
        
        <RouterLink to="/tv-mejores" class="sidebar-link" @click="cerrarMenu">
          <i class="bi bi-award-fill"></i>
          <span>Mejor Valoradas</span>
        </RouterLink>
      </div>
    </div>

    <div class="menu-section">
      <span class="section-label">Mi Espacio</span>
      <div class="nav-links-stack">
        <RouterLink to="/favoritos" class="sidebar-link" @click="cerrarMenu">
          <i class="bi bi-heart-fill"></i>
          <span>Mis Favoritos</span>
        </RouterLink>
      </div>
    </div>
  </nav>
</template>

<script setup>
  import { ref } from 'vue'
  import SearchBar from './SearchBar.vue'

  defineProps({
    textoBusqueda: {
      type: String,
      default: ''
    }
  })

  defineEmits(['buscar-global'])

  const menuAbierto = ref(false)
  const cerrarMenu = () => { menuAbierto.value = false }
</script>

<style scoped>
  .mobile-top-bar {
    position: fixed;
    top: 0; left: 0;
    width: 100%; height: 60px;
    background-color: #13141f;
    border-bottom: 1px solid #232431;
    display: flex;
    align-items: center; 
    justify-content: space-between;
    padding: 0 1rem;
    z-index: 1000;
    box-sizing: border-box;
    gap: 1rem;
  }

  .mobile-navbar-search {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    max-width: 55%;
  }

  .hamburger-btn {
    background: none; 
    border: none; 
    color: white;
    font-size: 1.6rem; 
    cursor: pointer; 
    display: flex; 
    align-items: center;
    -webkit-tap-highlight-color: transparent;
  }

  .sidebar-navigation { 
    position: fixed;
    top: 60px; left: 0;
    width: 100%; height: calc(100vh - 60px);
    overflow-y: auto;
    padding: 1rem;
    display: flex; 
    flex-direction: column; 
    gap: 1.5rem;
    border-bottom: 1px solid #232431;
    background-color: #11121a;
    z-index: 999;
    box-sizing: border-box;
    transform: translateY(-110%);
    opacity: 0;
    transition: transform 0.4s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.3s ease;
  }

  .sidebar-navigation.menu-open {
    transform: translateY(0);
    opacity: 1;
  }

  .sidebar-brand {
    display: flex; 
    align-items: center; 
    gap: 0.8rem; 
    font-size: 1.3rem; 
    font-weight: 800; 
    color: white; 
    padding-left: 0.5rem; 
  }

  .desktop-brand { 
    display: none; 
  } 

  .brand-icon { 
    color: #e50914; 
    font-size: 1.5rem; 
  }

  .sidebar-brand .dot { 
    display: inline-block; 
    transform: translateY(2px); 
    color: #e50914; 
  }

  .menu-section { 
    display: flex; 
    flex-direction: 
    column; gap: 0.5rem; 
  }
  
  .section-label { 
    font-size: 0.65rem; 
    text-transform: uppercase; 
    letter-spacing: 0.1rem; 
    color: #4b5563; 
    font-weight: 700; 
    padding-left: 0.5rem; 
  }

  .nav-links-stack { 
    display: grid; 
    grid-template-columns: repeat(2, 1fr); 
    gap: 0.4rem; 
  }

  .sidebar-link { 
    display: flex; 
    align-items: center; 
    gap: 0.8rem; 
    color: #9ca3af; 
    padding: 0.6rem 0.8rem; 
    border-radius: 10px; 
    font-size: 0.85rem; 
    font-weight: 500; 
    transition: all 0.2s ease; 
    text-decoration: none;
  }

  .sidebar-link i { 
    font-size: 1rem; 
  }

  .sidebar-link:hover { 
    background-color: rgba(255, 255, 255, 0.03); 
    color: white; 
  }

  .router-link-active {
    background-color: rgba(229, 9, 20, 0.1) !important; 
    color: #e50914 !important; 
    font-weight: 600;
  }

  @media (min-width: 992px) {
    .mobile-top-bar {
      display: none; 
    }

    .desktop-brand {
      display: flex; 
    }

    .sidebar-navigation { 
      width: 260px; 
      min-width: 260px; 
      height: 100vh; 
      padding: 2rem 1.5rem; 
      flex-direction: column; 
      gap: 2rem;
      border-right: 1px solid #232431;
      border-bottom: none;
      position: sticky;
      top: 0;
      transform: none; 
      opacity: 1;
      overflow-y: visible;
    }

    .nav-links-stack { 
      display: flex; 
      flex-direction: column; 
      gap: 0.4rem; 
    }

    .sidebar-link { 
      padding: 0.7rem 1rem; 
      font-size: 0.9rem; 
      width: 100%;
    }

    .sidebar-link i { 
      font-size: 1.1rem; 
    }

    .router-link-active { 
      position: relative; 
    }

    .router-link-active::before { 
      content: ''; 
      position: absolute; 
      left: 0; top: 25%; 
      height: 50%; 
      width: 3px; 
      background-color: #e50914; 
      border-radius: 0 4px 4px 0; 
    }
  }
</style>