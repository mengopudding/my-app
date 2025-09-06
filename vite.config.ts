import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/my-app/', // << -- add this line, 
            // If you have a different path change it to '/your-custom-repo-name/'
            // Must include leading and trail slash in quotes
  plugins: [react(), tailwindcss()],
})
