import _ from 'lodash'

/**
 * Splits a multiselect value string ("A, B, C") back into its single values.
 *
 * Multiselect values are joined with ', ' for the CSV export. Some thesaurus
 * entries contain ', ' themselves (e.g. "germanisch Stufe D, frühalamannisch"),
 * so a plain split would tear them apart. If a haystack (the thesaurus values)
 * is given, adjacent parts are re-joined to the longest known thesaurus value.
 *
 * Behaves like `_.toString(value).split(', ')` when no haystack is given.
 */
export default function splitMultiValue( value, haystack ){
	const parts = _.toString( value ).split(', ')
	if( !_.isArray( haystack ) || !haystack.length ) return parts

	const known = new Set( haystack )
	const result = []
	let i = 0

	while( i < parts.length ){
		let end = i // default: take the single part as it is
		for( let j = parts.length - 1; j > i; j-- ){ // longest match first
			if( known.has( parts.slice( i, j + 1 ).join(', ') ) ){
				end = j
				break
			}
		}
		result.push( parts.slice( i, end + 1 ).join(', ') )
		i = end + 1
	}

	return result
}
