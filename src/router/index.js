import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'populares',
      components: {
        default: () => import('@/views/HomeView.vue'),
        navbar: () => import('@/components/NavBar.vue')
      },
      props: { default: { section: 'popular' } } 
    },
    {
      path: '/cartelera',
      name: 'cartelera',
      components: {
        default: () => import('@/views/HomeView.vue'),
        navbar: () => import('@/components/NavBar.vue')
      },
      props: { default: { section: 'now_playing' } }
    },
    {
      path: '/mejores',
      name: 'mejores',
      components: {
        default: () => import('@/views/HomeView.vue'),
        navbar: () => import('@/components/NavBar.vue')
      },
      props: { default: { section: 'top_rated' } }
    },
    {
      path: '/animes',
      name: 'animes',
      components: {
        default: () => import('@/views/HomeView.vue'),
        navbar: () => import('@/components/NavBar.vue')
      },
      props: { default: { section: 'animes' } }
    },
    {
      path: '/tv-populares',
      name: 'tv_popular',
      components: {
        default: () => import('@/views/HomeView.vue'),
        navbar: () => import('@/components/NavBar.vue')
      },
      props: { default: { section: 'tv_popular' } }
    },
    {
      path: '/tv-mejores',
      name: 'tv_top_rated',
      components: {
        default: () => import('@/views/HomeView.vue'),
        navbar: () => import('@/components/NavBar.vue')
      },
      props: { default: { section: 'tv_top_rated' } }
    },
    {
      path: '/favoritos',
      name: 'favoritos',
      components: {
        default: () => import('@/views/FavoritesView.vue'),
        navbar: () => import('@/components/NavBar.vue')
      }
    },
    {
      path: '/detalle/:id',
      name: 'detail',
      components: {
        default: () => import('@/views/MovieDetailView.vue'),
        navbar: () => import('@/components/NavBar.vue')
      }
    },
    {
      path: '/artistas',
      name: 'artistas',
      components: {
        default: () => import('@/views/ArtistsView.vue'), 
        navbar: () => import('@/components/NavBar.vue')   
      }
    }
  ]
})

export default router