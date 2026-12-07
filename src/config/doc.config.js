import scheme from './schemes/fotometadaten.config.js'
import _ from 'lodash'

// current date as DD_MM_YYYY, e.g. 27_10_2026
const ddmmyyyy = function(){
	const d = new Date()
	const day   = _.padStart( d.getDate(), 2, '0' )
	const month = _.padStart( d.getMonth() + 1, 2, '0' )
	const year  = d.getFullYear()

	return [day, month, year].join('_')
}

// keeps only filename-safe characters
const toFilenamePart = function( value ){
	return _.toString( value ).trim().replace(/[^A-Za-z0-9-]/g, '')
}

export default {
	scheme  : scheme,
	csvTableLayout : 'horizontal',
	computed: {
		/**
		 * Filename format:
		 *   Foto_[Vorgangsnummer (Jahr)]_[Vorgangsnummer (lfd.)]_[Auftraggeber*in]_[Datum].csv
		 * e.g. Foto_2026_0123_MaxMustermann_27_10_2026.csv
		 * Empty parts are left out (no double underscores).
		 */
		title(){
			const jahr  = toFilenamePart( this.pairs['vorgangsnummer_jahr'] )
			const lfd   = toFilenamePart( this.pairs['vorgangsnummer_lfd'] )
			const user  = toFilenamePart( _.upperFirst( _.camelCase( this.pairs['auftraggeber_in'] ) ) )

			const parts = _.compact([ 'Foto', jahr, lfd, user, ddmmyyyy() ])

			return parts.join('_') + '.csv'
		}
	},
	methods : {},
}
