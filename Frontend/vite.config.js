import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/

//  How To Define Proxy
export default defineConfig({
   server:{
    proxy:{
      '/api':"http://localhost:5000",
    },

   },

  plugins: [react()],
})
