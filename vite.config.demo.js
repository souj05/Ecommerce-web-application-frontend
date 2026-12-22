import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
import {viteSingleFile} from 'vite-plugin-singlefile'
// Frontend-only demo: swaps the real API for a browser-based mock.
export default defineConfig({base:'./',plugins:[react(),viteSingleFile()],
  resolve:{alias:[{find:/^.*api\/client$/,replacement:'/src/api/mockApi.js'}]},define:{'import.meta.env.VITE_DEMO':'"1"'},build:{outDir:'dist-demo'}})
