import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Output layout matches the original production build:
// /assets/js/*.js, /assets/css/*.css, /assets/img/*, with source maps.
export default defineConfig({
	// relative paths: the same build runs in any folder, e.g. a domain that
	// points directly at it as well as GitHub Pages under /fotoauftrag-editor/
	base: './',
	plugins: [ vue() ],
	resolve: {
		alias: {
			'@': fileURLToPath( new URL('./src', import.meta.url) ),
		},
	},
	css: {
		devSourcemap: true,
		preprocessorOptions: {
			less: {
				// the styles rely on LESS 3 math (e.g. `@textElm[height]/2`)
				math: 'always',
				javascriptEnabled: true,
			},
		},
	},
	build: {
		outDir: 'dist',
		sourcemap: true,
		chunkSizeWarningLimit: 1000,
		rollupOptions: {
			output: {
				entryFileNames: 'assets/js/[name].[hash].js',
				chunkFileNames: 'assets/js/[name].[hash].js',
				assetFileNames: ( info ) => {
					const name = info.names?.[0] || info.name || ''
					if( name.endsWith('.css') ) return 'assets/css/[name].[hash][extname]'
					if( /\.(png|jpe?g|gif|svg|webp|ico)$/.test( name ) ) return 'assets/img/[name].[hash][extname]'
					return 'assets/[name].[hash][extname]'
				},
			},
		},
	},
})
