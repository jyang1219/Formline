import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
import {viteSingleFile} from 'vite-plugin-singlefile'
export default defineConfig({base:'./',plugins:[react(),viteSingleFile()], build:{outDir:'standalone',cssCodeSplit:false,assetsInlineLimit:9000000,chunkSizeWarningLimit:6500}})
