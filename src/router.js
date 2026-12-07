import { createRouter, createWebHistory } from 'vue-router'
import EditView from './views/EditView.vue'

export default createRouter({
	history: createWebHistory(import.meta.env.BASE_URL),
	linkActiveClass : 'routerLink--active',
	linkExactActiveClass : 'routerLink--exactActive',
	strict: true,
	routes: [
		{
			path: '/',
			name: 'EditView',
			component: EditView,
		},
		/*
		{
			path: '/',
			name: 'HomeView',
			component: () => import('./views/HomeView.vue'),
		},
		{
			path: '/edit',
			name: 'EditView',
			component: () => import('./views/EditView.vue'),
		},
		*/
	]
})
