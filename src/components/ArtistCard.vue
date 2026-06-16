<template>
  <div class="artist-card-premium">
    <div class="image-wrapper">
      <img 
        :src="artist.image" 
        :alt="artist.name" 
        class="artist-img" 
        @error="reemplazarAvatarRoto" 
      />
      <span class="type-badge">Artista</span>
    </div>

    <div class="artist-meta">
      <h4>{{ artist.name }}</h4>
      <p class="occupation">{{ artist.knownFor }}</p>
    </div>
    
  </div>
</template>

<script setup>
  const reemplazarAvatarRoto = (event) => {
    event.target.onerror = null 
    event.target.src = 'https://via.placeholder.com/500x750/13141f/9ca3af?text=Sin+Foto+Perfil'
  }

  defineProps({
    artist: {
      type: Object,
      required: true
    }
  })
</script>

<style scoped>
  .artist-card-premium {
    background-color: #13141f;
    border-radius: 12px;
    overflow: hidden;
    border: 1px solid #232431;
    transition: all 0.3s cubic-bezier(0.25, 1, 0.5, 1);
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 0.5rem;
    padding: 0.6rem;
    height: auto;
  }

  .image-wrapper {
    position: relative;
    width: 65px;      
    height: 65px;
    min-width: 65px;
    border-radius: 8px;
    overflow: hidden;
  }

  .artist-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .type-badge {
    position: absolute;
    bottom: 0; 
    left: 0;
    width: 100%;
    background: rgba(229, 9, 20, 0.9); 
    color: white;
    font-size: 0.55rem;
    font-weight: 700;
    text-transform: uppercase;
    text-align: center;
    padding: 2px 0;
  }

  .artist-meta {
    padding: 0 0.5rem;
    display: flex;
    flex-direction: column;
    gap: 0.1rem;
    flex: 1;
    min-width: 0; 
  }

  .artist-meta h4 {
    font-size: 0.9rem;
    color: #ffffff;
    font-weight: 600;
    margin: 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .occupation {
    font-size: 0.75rem;
    color: #9ca3af;
    margin: 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  img {
    color: transparent; 
    display: block;
  }
  
  img:not([src]), img[src=""] {
    opacity: 0;
  }

  @media (min-width: 992px) {
    .artist-card-premium {
      flex-direction: column; 
      align-items: stretch;
      gap: 0;
      padding: 0;
      height: 100%;
    }

    .artist-card-premium:hover {
      transform: translateY(-5px); 
      box-shadow: 0 12px 24px rgba(0, 0, 0, 0.6);
    }

    .image-wrapper {
      width: 100%;
      height: 260px; 
      border-radius: 0;
    }

    .type-badge {
      top: 0.8rem;
      left: 0.8rem;
      bottom: auto;
      width: auto;
      font-size: 0.65rem;
      padding: 4px 8px;
      border-radius: 4px;
      backdrop-filter: blur(4px);
    }

    .artist-meta {
      padding: 1rem;
    }
    
    .artist-meta h4 {
      font-size: 0.95rem;
    }
  }
</style>