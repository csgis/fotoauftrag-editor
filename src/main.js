import { createApp } from 'vue'
import lodash from 'lodash'
import jQuery from 'jquery'
import App from './App.vue'
import router from './router'
import store from './store'
import mq from './plugins/mq'

window.$ = window.jQuery = jQuery

const app = createApp(App)

// lodash as `$lodash` / `this.$lodash` in all templates and components (was vue-lodash).
// `_` is not possible in Vue 3: `this._` is the internal component instance.
app.config.globalProperties.$lodash = lodash

app.use(router)
app.use(store)
app.use(mq, {
	breakpoints: {
		xs : 350,
		sm : 750,
		md : 1023,
		dt : 1500,
		lg : 1799,
		xl : Infinity,
	}
})

app.mount('#app')
