// Converts data/thes_datierung.csv (columns: id,werte) into public/thesauri/datierungen.json
// Usage: npm run thesauri:datierungen
const fs = require('fs')
const path = require('path')
const Papa = require('papaparse')

const src = path.join(__dirname, '../data/thes_datierung.csv')
const dest = path.join(__dirname, '../public/thesauri/datierungen.json')

const { data, errors } = Papa.parse(fs.readFileSync(src, 'utf8').replace(/^﻿/, ''), {
	header: true,
	skipEmptyLines: true,
})
if (errors.length) throw new Error(JSON.stringify(errors))

const values = []
for (const row of data) {
	const value = String(row.werte || '').trim()
	if (value && !values.includes(value)) values.push(value)
}

fs.writeFileSync(dest, JSON.stringify(values))
console.log(`${values.length} Datierungen -> ${path.relative(process.cwd(), dest)}`)
