import { createRouter, createWebHistory } from 'vue-router'
import EditView from './views/EditView.vue'

// The build uses relative paths (base './'), so the folder the app is served
// from is only known at runtime: take the directory of the current URL.
function routerBase(){
	const base = import.meta.env.BASE_URL
	if( base.startsWith('/') ) return base
	return window.location.pathname.replace(/[^/]*$/, '')
}

export default createRouter({
	history: createWebHistory(routerBase()),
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
