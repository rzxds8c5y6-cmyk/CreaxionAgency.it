import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  ssr: { noExternal: ["gsap", "lenis", "@gsap/react", "motion", "framer-motion", "motion-dom", "motion-utils"] },
})
