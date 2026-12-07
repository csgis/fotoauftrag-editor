// Minimal event bus with the Vue 2 API ($on, $off, $once, $emit).
// Vue 3 instances no longer provide an event emitter.
const listeners = new Map()

export const EventBus = {
	$on( event, fn ){
		if( !listeners.has( event ) ) listeners.set( event, new Set() )
		listeners.get( event ).add( fn )
	},
	$off( event, fn ){
		if( !event ) return listeners.clear()
		if( !fn ) return listeners.delete( event )
		listeners.get( event )?.delete( fn )
	},
	$once( event, fn ){
		const wrapper = ( ...args ) => { this.$off( event, wrapper ); fn( ...args ) }
		this.$on( event, wrapper )
	},
	$emit( event, ...args ){
		listeners.get( event )?.forEach( fn => fn( ...args ) )
	},
}
