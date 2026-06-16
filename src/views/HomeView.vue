<template>
  <div class="dashboard-layout">
    <div class="main-columns-container">

      <div class="center-panel">
        
        <div v-if="cargando" class="loader-container">
          <i class="bi bi-arrow-clockwise spinner-icon"></i>
          <p class="loader-text">Cargando cartelera...</p>
        </div>

        <div v-else class="content-fade">
          <GenreTabs 
            v-if="searchQuery === ''" 
            :genero-activo="generoSeleccionado" 
            @filtrar-genero="(id) => generoSeleccionado = id" 
          />

          <HeroBanner 
            v-if="peliculaDestacada && searchQuery === ''" 
            :featured="peliculaDestacada" 
          />

          <section class="movies-section">
            <h3 class="section-title">
              {{ searchQuery ? 'Resultados de Búsqueda' : 'Catálogo' }}
            </h3>
            <MovieList :movies="elementosFiltrados" />
          </section>
        </div>
      </div>

      <SidebarLists 
        :trending="tendencias" 
        :artists="artistas" 
        :texto-busqueda="searchQuery" 
        @buscar-propio="buscarEnAPI"
      />

    </div>
  </div>
</template>

<script setup>
  import { ref, onMounted, computed } from 'vue'
  import GenreTabs from '@/components/GenreTabs.vue'
  import HeroBanner from '@/components/HeroBanner.vue'
  import MovieList from '@/components/MovieList.vue'
  import SidebarLists from '@/components/SidebarLists.vue'

  const props = defineProps({
    section: {
      type: String,
      default: 'popular'
    }
  })

  const searchQuery = ref('')
  const artistas = ref([])
  const peliculas = ref([])
  const tendencias = ref([])
  const peliculaDestacada = ref(null)
  const generoSeleccionado = ref('')
  const cargando = ref(false)

  const API_KEY = '62f91699b909468d51dd77f77ddf3d54'

  const cargarSeccionOriginal = (tipo) => {
    cargando.value = true 
    const rutasAPI = {
      popular: `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=es-ES`,
      now_playing: `https://api.themoviedb.org/3/movie/now_playing?api_key=${API_KEY}&language=es-ES`,
      top_rated: `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}&language=es-ES`,
      animes: `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&language=es-ES&with_genres=16&with_origin_country=JP`,
      tv_popular: `https://api.themoviedb.org/3/tv/popular?api_key=${API_KEY}&language=es-ES`,
      tv_top_rated: `https://api.themoviedb.org/3/tv/top_rated?api_key=${API_KEY}&language=es-ES`
    }
    const url = rutasAPI[tipo] || rutasAPI.popular

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        peliculas.value = data.results.map(item => ({
          id: item.id, isArtist: false, title: item.title || item.name,
          year: item.release_date ? item.release_date.split('-')[0] : (item.first_air_date ? item.first_air_date.split('-')[0] : 'N/A'),
          rating: item.vote_average ? item.vote_average.toFixed(1) : '0.0',
          poster: item.poster_path ? `https://image.tmdb.org/t/p/w500${item.poster_path}` : null,
          backdrop: item.backdrop_path ? `https://image.tmdb.org/t/p/w1280${item.backdrop_path}` : '',
          genreIds: item.genre_ids || []
        }))
        if (peliculas.value.length > 0) peliculaDestacada.value = peliculas.value[0]
        cargando.value = false
      })
      .catch((err) => { console.error(err); cargando.value = false })
  }

  onMounted(() => {
    cargarSeccionOriginal(props.section)
    fetch(`https://api.themoviedb.org/3/trending/movie/week?api_key=${API_KEY}&language=es-ES`)
      .then(res => res.json()).then(data => {
        tendencias.value = data.results.slice(0, 3).map(item => ({
          id: item.id, 
          title: item.title, 
          year: item.release_date ? item.release_date.split('-')[0] : 'N/A',
          rating: item.vote_average.toFixed(1), 
          poster: item.poster_path ? `https://image.tmdb.org/t/p/w185${item.poster_path}` : null
        }))
      })
    fetch(`https://api.themoviedb.org/3/person/popular?api_key=${API_KEY}&language=es-ES&page=1`)
      .then(res => res.json()).then(data => {
        artistas.value = data.results.slice(0, 3).map(item => ({
          id: item.id, 
          name: item.name, 
          knownFor: item.known_for?.length > 0 ? (item.known_for[0].title || item.known_for[0].name) : 'Actuación',
          image: item.profile_path ? `https://image.tmdb.org/t/p/w185${item.profile_path}` : null
        }))
      })
  })

  const elementosFiltrados = computed(() => {
    return peliculas.value.filter(movie => generoSeleccionado.value === '' || movie.genreIds?.includes(Number(generoSeleccionado.value)))
  })

  const buscarEnAPI = (texto) => {
    searchQuery.value = texto
    if (texto.trim() === '') { cargarSeccionOriginal(props.section); return }
    fetch(`https://api.themoviedb.org/3/search/multi?api_key=${API_KEY}&language=es-ES&query=${encodeURIComponent(texto)}&page=1`)
      .then(res => res.json()).then(data => {
        peliculas.value = data.results.map(item => {
          if (item.media_type === 'person') {
            return { 
              id: item.id, 
              isArtist: true, 
              name: item.name, 
              knownFor: item.known_for?.length > 0 ? (item.known_for[0].title || item.known_for[0].name) : 'Actuación', 
              image: item.profile_path ? `https://image.tmdb.org/t/p/w500${item.profile_path}` : null }
          } else {
            return { 
              id: item.id, 
              isArtist: false, 
              title: item.title || item.name, year: item.release_date ? item.release_date.split('-')[0] : (item.first_air_date ? item.first_air_date.split('-')[0] : 'N/A'), 
              rating: item.vote_average ? item.vote_average.toFixed(1) : '0.0', poster: item.poster_path ? `https://image.tmdb.org/t/p/w500${item.poster_path}` : null, 
              backdrop: item.backdrop_path ? `https://image.tmdb.org/t/p/w1280${item.backdrop_path}` : '', 
              genreIds: item.genre_ids || [] }
          }
        })
      })
  }
</script>

<style scoped>
  .dashboard-layout {
    width: 100%; 
    min-height: 100vh; 
    background-color: #11121a; 
    color: #ffffff;
    font-family: 'Poppins', sans-serif; 
    overflow-x: hidden; 
    box-sizing: border-box;
  }

  .main-columns-container { 
    display: flex; 
    flex-direction: column; 
    width: 100%; 
    max-width: 100vw; 
    box-sizing: border-box;
  }

  .center-panel { 
    width: 100%; 
    max-width: 100vw; 
    padding: 5.5rem 1rem 2rem 1rem; 
    box-sizing: border-box;
  }

  .section-title { 
    font-size: 1.1rem; 
    margin-bottom: 1rem; 
    color: white; 
    font-weight: 600; 
  }

  .loader-container { 
    display: flex; 
    flex-direction: column; 
    align-items: center; 
    justify-content: center; 
    min-height: 50vh; 
    gap: 1.2rem; 
  }

  .spinner-icon { 
    font-size: 2.5rem; 
    color: #e50914; 
    animation: spin 0.8s linear infinite; 
  }

  .loader-text { 
    color: #9ca3af; 
    font-size: 0.9rem; 
    font-weight: 500; 
  }

  @keyframes spin { 
    from { 
      transform: rotate(0deg); 
    } 
    to { 
      transform: rotate(360deg); 
    } 
  }

  .content-fade {
    animation: fadeIn 0.4s 
    ease-in-out; 
    width: 100%; 
  }

  @keyframes fadeIn { 
    from { 
      opacity: 0; 
    } 
    to { 
      opacity: 1; 
    } 
  }

  @media (min-width: 992px) {
    .main-columns-container { 
      flex-direction: row; 
      align-items: flex-start; 
    }

    .center-panel { 
      padding: 2rem 3rem; 
    }

    .section-title { 
      font-size: 1.2rem; 
      margin-bottom: 1.2rem; 
    }

    .spinner-icon { 
      font-size: 3rem; 
    }

    .loader-text { 
      font-size: 0.95rem; 
    }
  }
</style>