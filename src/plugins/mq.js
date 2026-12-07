import { reactive } from 'vue'

// Small replacement for vue-mq (Vue 2 only): provides `$mq`, the name of the
// current breakpoint. A breakpoint applies while the window width is below its value.
export default {
	install( app, { breakpoints } ){
		const entries = Object.entries( breakpoints ).sort( (a, b) => a[1] - b[1] )
		const state   = reactive({ current: '' })

		const update = () => {
			const width = window.innerWidth
			state.current = ( entries.find( ([, max]) => width < max ) || entries[entries.length - 1] )[0]
		}
		update()
		window.addEventListener( 'resize', update, { passive: true } )

		Object.defineProperty( app.config.globalProperties, '$mq', {
			get: () => state.current,
		})
	},
}
