import { createRouter, createWebHistory } from 'vue-router'

// page components — one import per route, flat and readable
import HomePage   from '../pages/Home_Page.vue'
import CreatePage from '../pages/Create_Page.vue'
import AboutPage  from '../pages/About_Page.vue'
import DetailPage from '../pages/Detail_Page.vue'

// define the four routes from the spec
// detail page takes an id param so we can look up the right todo
const routes = [
  { path: '/',          component: HomePage },
  { path: '/create',    component: CreatePage },
  { path: '/about',     component: AboutPage },
  { path: '/todo/:id',  component: DetailPage },
]

// using createWebHistory so we get clean URLs without the # hash
const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router