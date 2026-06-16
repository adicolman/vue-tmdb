<template>
  <header v-if="featured" class="hero-banner">
    <div class="hero-bg-zoom" :style="{ backgroundImage: `url(${featured.backdrop})` }"></div>
    
    <div class="hero-overlay-darken"></div>
    <div class="hero-overlay-gradient"></div>
    
    <div class="hero-content">
      <span class="trending-badge">
        <i class="bi bi-fire"></i> DESTACADO
      </span>
      <h2 class="hero-title">{{ featured.title }}</h2>
      <p class="hero-genres">
        <span>Año: {{ featured.year }}</span>
        <span class="separator">•</span>
        <span class="rating-wrapper">
          <i class="bi bi-star-fill text-warning"></i> {{ featured.rating }}
        </span>
      </p>
    </div>
  </header>
</template>

<script setup>
  defineProps({
    featured: {
      type: Object,
      default: null
    }
  })
</script>

<style scoped>
  .hero-banner {
    height: 240px; 
    padding: 1.5rem; 
    border-radius: 16px;
    display: flex;
    align-items: flex-end;
    margin-bottom: 1.5rem;
    border: 1px solid rgba(255, 255, 255, 0.06);
    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.5); 
    position: relative;
    overflow: hidden;
    cursor: pointer;
    background-color: #11121a; 
  }

  .hero-bg-zoom {
    position: absolute;
    top: 0; left: 0; width: 100%; height: 100%;
    background-repeat: no-repeat;
    background-position: center center; 
    background-size: cover;
    transition: transform 0.8s cubic-bezier(0.25, 1, 0.5, 1);
    z-index: 1;
  }

  .hero-overlay-darken {
    position: absolute;
    top: 0; left: 0; width: 100%; height: 100%;
    background-color: rgba(17, 18, 26, 0.35); 
    z-index: 2;
    pointer-events: none;
  }

  .hero-overlay-gradient {
    position: absolute;
    top: 0; left: 0; width: 100%; height: 100%;
    background: linear-gradient(
      180deg, 
      rgba(17, 18, 26, 0) 0%, 
      rgba(17, 18, 26, 0.6) 50%, 
      rgba(17, 18, 26, 0.98) 100 
    );
    z-index: 3;
    pointer-events: none;
  }

  .hero-banner::before {
    content: '';
    position: absolute;
    top: 0; left: 0; width: 100%; height: 100%;
    background: radial-gradient(circle at 50% 100%, rgba(17, 18, 26, 0.9) 0%, rgba(17, 18, 26, 0) 80%); 
    z-index: 4;
    pointer-events: none;
  }

  .hero-content {
    position: relative;
    z-index: 5;
    width: 100%; 
    animation: fadeInText 0.6s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .trending-badge {
    background: rgba(229, 9, 20, 0.25); 
    color: #ff333f;
    border: 1px solid rgba(229, 9, 20, 0.45);
    padding: 4px 10px;
    font-size: 0.6rem; 
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.08rem;
    border-radius: 20px; 
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
    backdrop-filter: blur(12px);
    margin-bottom: 0.6rem;
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
  }

  .trending-badge i {
    font-size: 0.75rem;
    animation: flicker 1.5s infinite alternate;
  }

  .hero-title {
    margin: 0 0 0.4rem 0;
    font-size: 1.8rem; 
    color: #ffffff;
    font-weight: 900; 
    letter-spacing: -0.02rem;
    line-height: 1.2;
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.9);
  }

  .hero-genres {
    margin: 0;
    font-size: 0.85rem; 
    color: #e5e7eb; 
    font-weight: 600; 
    display: flex;
    align-items: center;
    gap: 0.4rem;
  }

  .separator {
    color: #9ca3af;
    font-weight: bold;
  }

  .rating-wrapper {
    color: #fbbf24;
    font-weight: 700;
    display: flex;
    align-items: center;
    gap: 0.2rem;
  }

  @keyframes fadeInText {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @keyframes flicker {
    0% { opacity: 0.7; transform: scale(0.95); }
    100% { opacity: 1; transform: scale(1.05); }
  }

  @media (min-width: 992px) {
    .hero-banner {
      height: 360px; 
      padding: 3.5rem;
      margin-bottom: 2.5rem;
    }

    .hero-banner:hover .hero-bg-zoom {
      transform: scale(1.04); 
    }

    .hero-bg-zoom {
      background-position: center 25%; 
    }

    .hero-banner::before {
      background: radial-gradient(circle at 10% 90%, rgba(17, 18, 26, 0.85) 0%, rgba(17, 18, 26, 0) 70%); 
    }

    .trending-badge {
      padding: 6px 14px;
      font-size: 0.7rem;
      letter-spacing: 0.12rem;
      margin-bottom: 1rem;
    }

    .hero-title {
      font-size: 3.2rem; 
      margin-bottom: 0.6rem;
      line-height: 1.15;
      text-shadow: 
        0 2px 4px rgba(0, 0, 0, 0.8),
        0 4px 12px rgba(17, 18, 26, 0.9),
        0 8px 24px rgba(17, 18, 26, 0.9);
    }

    .hero-genres {
      font-size: 1rem;
      gap: 0.5rem;
    }
  }
</style>